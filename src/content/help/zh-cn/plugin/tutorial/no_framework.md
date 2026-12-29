# 不使用框架的插件 (教程)

其他教程都使用 `etlframe.h` 中的框架。框架很方便，但并非必需。插件就是导出几个函数的 64 位 DLL，因此你也可以直接用普通的 C++ 代码或用其他语言来编写。 {{win}}

## C++

这是一个完整的插件。它只需要[插件库](https://github.com/Emurasoft/emeditor-plugin-library)中的 `plugin.h` 和 `exports.def`。

```cpp
#include <windows.h>
#include "plugin.h"

extern "C" void __stdcall OnCommand( HWND hwndView )
{
	Editor_InsertStringW( hwndView, L"Hello", true );
}

extern "C" BOOL __stdcall QueryStatus( HWND hwndView, LPBOOL pbChecked )
{
	*pbChecked = FALSE;
	return TRUE;   // 该命令可用
}

extern "C" void __stdcall OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
}

// 文本由 PlugInProc 提供，因此这些函数返回 0。
extern "C" UINT __stdcall GetMenuTextID()       { return 0; }
extern "C" UINT __stdcall GetStatusMessageID()  { return 0; }
extern "C" UINT __stdcall GetBitmapID()         { return 0; }

// 将文本复制到 EmEditor 的缓冲区，并返回所需的大小，包括空字符。
static LRESULT ReturnText( LPCWSTR pszText, WPARAM cchBuf, LPARAM lParam )
{
	const size_t cch = wcslen( pszText ) + 1;
	if( lParam != 0 && cchBuf >= cch )  wcscpy_s( (LPWSTR)lParam, cchBuf, pszText );
	return (LRESULT)cch;
}

extern "C" LRESULT __stdcall PlugInProc( HWND hwnd, UINT nMsg, WPARAM wParam, LPARAM lParam )
{
	switch( nMsg ){
	case EP_GET_NAMEW:           return ReturnText( L"My Plug-in", wParam, lParam );
	case EP_GET_MENU_TEXT:       return ReturnText( L"Insert Hello", wParam, lParam );
	case EP_GET_STATUS_MESSAGE:  return ReturnText( L"Inserts Hello at the cursor", wParam, lParam );
	case EP_GET_VERSIONW:        return ReturnText( L"Version 1.0", wParam, lParam );
	}
	return 0;
}
```

请按照[你的第一个插件 (教程)](first_plugin)中的说明创建项目，但只添加此文件、`plugin.h` 和 `exports.def`。不需要资源文件。

- [导出函数](../exports/index)介绍这些函数，[插件消息](../plugin_message/index)介绍 `PlugInProc` 的消息。
- `PlugInProc` 返回文本的大小。如果 `lParam` 为 0，则不复制文本。
- EmEditor 的所有窗口都调用相同的函数。如果插件要为每个窗口保存数据，请根据窗口句柄来查找相应的数据。使用框架时不需要这样做。请参阅[插件和多个窗口 (教程)](windows)。

## 其他语言

只要能够为 Windows 创建 64 位 DLL，并导出 C 风格的函数，这种语言就可以使用。下面的示例使用 Rust。`Cargo.toml` 的内容如下：

```toml
[package]
name = "my_plugin"
version = "0.1.0"
edition = "2021"

[lib]
crate-type = ["cdylib"]
```

`src/lib.rs` 的内容如下：

```rust
#![allow(non_snake_case, unused_variables)]
use std::ffi::c_void;

type Hwnd = *mut c_void;

const EE_INSERT_STRINGW: u32 = 0x0400 + 0x400 + 52;   // WM_USER + 0x400 是 plugin.h 中的 EE_FIRST
const EP_FIRST: u32 = 0x0400 + 0x500;
const EP_GET_NAMEW: u32 = EP_FIRST + 3;
const EP_GET_VERSIONW: u32 = EP_FIRST + 5;
const EP_GET_MENU_TEXT: u32 = EP_FIRST + 13;
const EP_GET_STATUS_MESSAGE: u32 = EP_FIRST + 14;

#[link(name = "user32")]
extern "system" {
    fn SendMessageW(hwnd: Hwnd, msg: u32, wparam: usize, lparam: isize) -> isize;
}

fn to_utf16(text: &str) -> Vec<u16> {
    text.encode_utf16().chain(Some(0)).collect()
}

#[no_mangle]
pub extern "system" fn OnCommand(hwnd_view: Hwnd) {
    let text = to_utf16("Hello from Rust");
    unsafe { SendMessageW(hwnd_view, EE_INSERT_STRINGW, 0, text.as_ptr() as isize) };
}

#[no_mangle]
pub extern "system" fn QueryStatus(hwnd_view: Hwnd, checked: *mut i32) -> i32 {
    unsafe { *checked = 0 };
    1
}

#[no_mangle]
pub extern "system" fn OnEvents(hwnd_view: Hwnd, event: u32, lparam: isize) {}

#[no_mangle]
pub extern "system" fn GetMenuTextID() -> u32 { 0 }

#[no_mangle]
pub extern "system" fn GetStatusMessageID() -> u32 { 0 }

#[no_mangle]
pub extern "system" fn GetBitmapID() -> u32 { 0 }

#[no_mangle]
pub extern "system" fn PlugInProc(hwnd: Hwnd, msg: u32, wparam: usize, lparam: isize) -> isize {
    let text = to_utf16(match msg {
        EP_GET_NAMEW => "My Rust Plug-in",
        EP_GET_MENU_TEXT => "Insert Hello",
        EP_GET_STATUS_MESSAGE => "Inserts Hello at the cursor",
        EP_GET_VERSIONW => "Version 1.0",
        _ => return 0,
    });
    // 如果 lparam 为 0，则 EmEditor 只查询大小。
    if lparam != 0 && wparam >= text.len() {
        unsafe { std::ptr::copy_nonoverlapping(text.as_ptr(), lparam as *mut u16, text.len()) };
    }
    text.len() as isize
}
```

请用 `cargo build --release` 生成，然后在 [**自定义插件**](../../cmd/tools/customize_plug_ins) 中添加 `target\release\my_plugin.dll`。

- [内联函数](../macro/index)只能在 C++ 中使用。在其他语言中，请用 `SendMessageW` 发送[消息](../message/index)。每个内联函数的页面都有指向相应消息的链接。
- `plugin.h` 包含消息和标志的值以及结构的定义。结构的大小和成员的顺序必须与 C++ 中的相同。
- 字符串采用 UTF-16，并以空字符结尾。
- 插件中的错误（例如 Rust 的 panic）会导致 EmEditor 关闭。请在函数返回之前捕获错误。

## 另请参阅

- [你的第一个插件 (教程)](first_plugin)
- [导出函数](../exports/index)
- [消息](../message/index)
