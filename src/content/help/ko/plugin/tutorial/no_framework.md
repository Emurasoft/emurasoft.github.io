# 프레임워크 없이 플러그 인 만들기 (튜토리얼)

다른 튜토리얼에서는 `etlframe.h`의 프레임워크를 사용합니다. 프레임워크는 편리하지만 반드시 필요한 것은 아닙니다. 플러그 인은 몇 가지 함수를 내보내는 64비트 DLL이므로, 프레임워크 없이 C++만으로 작성하거나 다른 언어로 작성할 수도 있습니다. {{win}}

## C++

다음은 플러그 인의 전체 코드입니다. [플러그 인 라이브러리](https://github.com/Emurasoft/emeditor-plugin-library)의 `plugin.h`와 `exports.def`만 있으면 됩니다.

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
	return TRUE;   // 명령을 사용할 수 있음
}

extern "C" void __stdcall OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
}

// 텍스트는 PlugInProc에서 전달하므로 이 함수들은 0을 반환합니다.
extern "C" UINT __stdcall GetMenuTextID()       { return 0; }
extern "C" UINT __stdcall GetStatusMessageID()  { return 0; }
extern "C" UINT __stdcall GetBitmapID()         { return 0; }

// 텍스트를 EmEditor의 버퍼에 복사하고, null 문자를 포함하여 필요한 크기를 반환합니다.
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

[첫 번째 플러그 인 (튜토리얼)](first_plugin)에서와 같은 방법으로 프로젝트를 만들되, 이 파일과 `plugin.h`, `exports.def`만 추가하십시오. 리소스 파일은 필요 없습니다.

- 함수에 대한 설명은 [내보낼 함수](../exports/index)를, `PlugInProc`의 메시지에 대한 설명은 [플러그 인 메시지](../plugin_message/index)를 참조하십시오.
- `PlugInProc`는 텍스트의 크기를 반환합니다. `lParam`이 0이면 텍스트를 복사하지 않습니다.
- EmEditor의 모든 창이 같은 함수를 호출합니다. 플러그 인이 창마다 데이터를 저장하는 경우에는 창 핸들로 해당 데이터를 찾으십시오. 프레임워크를 사용하면 이 작업이 필요 없습니다. [플러그 인과 여러 창 (튜토리얼)](windows)을 참조하십시오.

## 다른 언어

C 형식의 함수가 있는 Windows용 64비트 DLL을 만들 수 있는 언어라면 사용할 수 있습니다. 다음 예시에서는 Rust를 사용합니다. `Cargo.toml`의 내용은 다음과 같습니다.

```toml
[package]
name = "my_plugin"
version = "0.1.0"
edition = "2021"

[lib]
crate-type = ["cdylib"]
```

`src/lib.rs`의 내용은 다음과 같습니다.

```rust
#![allow(non_snake_case, unused_variables)]
use std::ffi::c_void;

type Hwnd = *mut c_void;

const EE_INSERT_STRINGW: u32 = 0x0400 + 0x400 + 52;   // WM_USER + 0x400은 plugin.h의 EE_FIRST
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
    // lparam이 0이면 EmEditor는 크기만 요청합니다.
    if lparam != 0 && wparam >= text.len() {
        unsafe { std::ptr::copy_nonoverlapping(text.as_ptr(), lparam as *mut u16, text.len()) };
    }
    text.len() as isize
}
```

`cargo build --release`로 빌드하고, [**플러그 인 사용자 지정**](../../cmd/tools/customize_plug_ins)에서 `target\release\my_plugin.dll`을 추가합니다.

- [인라인 함수](../macro/index)는 C++에서만 사용할 수 있습니다. 다른 언어에서는 `SendMessageW`로 [메시지](../message/index)를 보내십시오. 인라인 함수의 각 페이지에 해당 메시지의 링크가 있습니다.
- 메시지, 플래그의 값과 구조체는 `plugin.h`에 정의되어 있습니다. 구조체의 크기와 멤버의 순서는 C++에서와 같아야 합니다.
- 문자열은 UTF-16이며 null 문자로 끝납니다.
- Rust의 패닉과 같은 오류가 플러그 인에서 발생하면 EmEditor가 종료됩니다. 함수가 반환되기 전에 오류를 처리하십시오.

## 참조

- [첫 번째 플러그 인 (튜토리얼)](first_plugin)
- [내보낼 함수](../exports/index)
- [메시지](../message/index)
