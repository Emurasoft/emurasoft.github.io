# 不使用框架的外掛程式 (教學)

其他教學使用 `etlframe.h` 中的框架。框架很方便，但並非必要。外掛程式是匯出幾個函式的 64 位元 DLL，因此您也可以只使用一般的 C++ 或使用其他語言撰寫。 {{win}}

## C++

以下是完整的外掛程式。它只需要[外掛程式程式庫](https://github.com/Emurasoft/emeditor-plugin-library)的 `plugin.h` 和 `exports.def`。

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
	return TRUE;   // 命令可以使用
}

extern "C" void __stdcall OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
}

// 文字由 PlugInProc 提供，因此這些函式會傳回 0。
extern "C" UINT __stdcall GetMenuTextID()       { return 0; }
extern "C" UINT __stdcall GetStatusMessageID()  { return 0; }
extern "C" UINT __stdcall GetBitmapID()         { return 0; }

// 將文字複製到 EmEditor 的緩衝區，並傳回所需的大小 (包含空字元)。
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

請依照[您的第一個外掛程式 (教學)](first_plugin)的說明建立專案，但只加入此檔案、`plugin.h` 和 `exports.def`。不需要資源檔。

- [匯出函式](../exports/index)說明這些函式，[外掛程式訊息](../plugin_message/index)說明 `PlugInProc` 的訊息。
- `PlugInProc` 會傳回文字的大小。如果 `lParam` 是 0，則不會複製文字。
- EmEditor 的所有視窗都會呼叫相同的函式。如果外掛程式要為每個視窗保留資料，請使用視窗的控制代碼來尋找資料。使用框架時，不需要這麼做。請參閱[外掛程式和多個視窗 (教學)](windows)。

## 其他語言

只要能夠建立 Windows 的 64 位元 DLL，並匯出 C 形式的函式，就可以使用該語言。以下範例使用 Rust。`Cargo.toml` 的內容如下：

```toml
[package]
name = "my_plugin"
version = "0.1.0"
edition = "2021"

[lib]
crate-type = ["cdylib"]
```

`src/lib.rs` 的內容如下：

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
    // 如果 lparam 是 0，EmEditor 只會查詢大小。
    if lparam != 0 && wparam >= text.len() {
        unsafe { std::ptr::copy_nonoverlapping(text.as_ptr(), lparam as *mut u16, text.len()) };
    }
    text.len() as isize
}
```

請使用 `cargo build --release` 建置，然後在 [**自訂外掛程式**](../../cmd/tools/customize_plug_ins) 中新增 `target\release\my_plugin.dll`。

- [內嵌函式](../macro/index)只能在 C++ 中使用。在其他語言中，請使用 `SendMessageW` 傳送[訊息](../message/index)。每個內嵌函式的頁面都有對應訊息的連結。
- `plugin.h` 包含訊息、旗標和結構的值。結構的大小和成員的順序必須與 C++ 相同。
- 字串使用 UTF-16，並以空字元結尾。
- 外掛程式中的錯誤 (例如 Rust 的 panic) 會導致 EmEditor 關閉。請在函式返回之前攔截錯誤。

## 另請參閱

- [您的第一個外掛程式 (教學)](first_plugin)
- [匯出函式](../exports/index)
- [訊息](../message/index)
