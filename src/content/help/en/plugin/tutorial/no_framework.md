# A Plug-in without the Framework (Tutorial)

The other tutorials use the framework in `etlframe.h`. It is convenient, but not necessary. A plug-in is a 64-bit DLL that exports a few functions, so you can also write it with plain C++ or in another language. {{win}}

## C++

This is a whole plug-in. It needs only `plugin.h` and `exports.def` from the [plug-in library](https://github.com/Emurasoft/emeditor-plugin-library).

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
	return TRUE;   // the command is enabled
}

extern "C" void __stdcall OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
}

// The texts come from PlugInProc, so these functions return 0.
extern "C" UINT __stdcall GetMenuTextID()       { return 0; }
extern "C" UINT __stdcall GetStatusMessageID()  { return 0; }
extern "C" UINT __stdcall GetBitmapID()         { return 0; }

// Copies a text to the buffer of EmEditor, and returns the size that is needed, including the null character.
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

Create the project as in [Your First Plug-in (Tutorial)](first_plugin), but add only this file, `plugin.h`, and `exports.def`. No resource file is necessary.

- [Functions to Export](../exports/index) explains the functions, and [Messages to Plug-ins](../plugin_message/index) explains the messages of `PlugInProc`.
- `PlugInProc` returns the size of a text. If `lParam` is 0, it does not copy the text.
- All windows of EmEditor call the same functions. If the plug-in keeps data for each window, use the handle of the window to find it. With the framework, this is not necessary. See [Plug-ins and Several Windows (Tutorial)](windows).

## Other Languages

A language is suitable if it can create a 64-bit DLL for Windows with functions of the C type. The following example uses Rust. These are the lines of `Cargo.toml`:

```toml
[package]
name = "my_plugin"
version = "0.1.0"
edition = "2021"

[lib]
crate-type = ["cdylib"]
```

And this is `src/lib.rs`:

```rust
#![allow(non_snake_case, unused_variables)]
use std::ffi::c_void;

type Hwnd = *mut c_void;

const EE_INSERT_STRINGW: u32 = 0x0400 + 0x400 + 52;   // WM_USER + 0x400 is EE_FIRST in plugin.h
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
    // If lparam is 0, EmEditor asks only for the size.
    if lparam != 0 && wparam >= text.len() {
        unsafe { std::ptr::copy_nonoverlapping(text.as_ptr(), lparam as *mut u16, text.len()) };
    }
    text.len() as isize
}
```

Build it with `cargo build --release`, and add `target\release\my_plugin.dll` in [**Customize Plug-ins**](../../cmd/tools/customize_plug_ins).

- The [inline functions](../macro/index) exist only in C++. In other languages, send the [messages](../message/index) with `SendMessageW`. Each page of an inline function has a link to its message.
- `plugin.h` contains the values of the messages and flags, and the definitions of the structures. A structure must have the same size and the same order of members as in C++.
- Strings are UTF-16 and end with a null character.
- An error in the plug-in, such as a panic in Rust, closes EmEditor. Catch errors before a function returns.

## See Also

- [Your First Plug-in (Tutorial)](first_plugin)
- [Functions to Export](../exports/index)
- [Messages](../message/index)
