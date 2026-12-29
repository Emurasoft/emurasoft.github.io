# フレームワークを使用せずにプラグインを作成する (チュートリアル)

ほかのチュートリアルでは、`etlframe.h` のフレームワークを使用しています。フレームワークは便利ですが、必須ではありません。プラグインは、いくつかの関数をエクスポートする 64 ビットの DLL なので、フレームワークのない C++ や、ほかの言語でも作成できます。 {{win}}

## C++

次のコードは、プラグイン全体のコードです。必要なファイルは、[プラグイン ライブラリ](https://github.com/Emurasoft/emeditor-plugin-library)の `plugin.h` と `exports.def` だけです。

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
	return TRUE;   // コマンドは有効
}

extern "C" void __stdcall OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
}

// 文字列は PlugInProc で返すため、これらの関数は 0 を返す。
extern "C" UINT __stdcall GetMenuTextID()       { return 0; }
extern "C" UINT __stdcall GetStatusMessageID()  { return 0; }
extern "C" UINT __stdcall GetBitmapID()         { return 0; }

// 文字列を EmEditor のバッファーにコピーし、ヌル文字を含む必要なサイズを返す。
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

[最初のプラグインを作成する (チュートリアル)](first_plugin)と同じ手順でプロジェクトを作成しますが、追加するのは、このファイル、`plugin.h`、`exports.def` だけです。リソース ファイルは必要ありません。

- 各関数については[エクスポートする関数](../exports/index)を、`PlugInProc` が受け取るメッセージについては[プラグインへのメッセージ](../plugin_message/index)を参照してください。
- `PlugInProc` は、文字列のサイズを返します。`lParam` が 0 の場合、文字列はコピーしません。
- EmEditor のどのウィンドウからも、同じ関数が呼び出されます。ウィンドウごとにデータを保持する場合は、ウィンドウのハンドルを使ってデータを区別してください。フレームワークを使用する場合、この処理は必要ありません。[複数のウィンドウに対応する (チュートリアル)](windows)を参照してください。

## ほかの言語

C 形式の関数をエクスポートする、Windows 用の 64 ビットの DLL を作成できる言語であれば、使用できます。次の例では、Rust を使用します。`Cargo.toml` の内容は次のとおりです。

```toml
[package]
name = "my_plugin"
version = "0.1.0"
edition = "2021"

[lib]
crate-type = ["cdylib"]
```

`src/lib.rs` の内容は次のとおりです。

```rust
#![allow(non_snake_case, unused_variables)]
use std::ffi::c_void;

type Hwnd = *mut c_void;

const EE_INSERT_STRINGW: u32 = 0x0400 + 0x400 + 52;   // WM_USER + 0x400 は plugin.h の EE_FIRST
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
    // lparam が 0 の場合、EmEditor はサイズだけを要求している。
    if lparam != 0 && wparam >= text.len() {
        unsafe { std::ptr::copy_nonoverlapping(text.as_ptr(), lparam as *mut u16, text.len()) };
    }
    text.len() as isize
}
```

`cargo build --release` でビルドし、[\[プラグインの設定\]](../../cmd/tools/customize_plug_ins)で `target\release\my_plugin.dll` を追加します。

- [インライン関数](../macro/index)は、C++ だけで使用できます。ほかの言語では、`SendMessageW` で[メッセージ](../message/index)を送ってください。インライン関数の各ページに、対応するメッセージへのリンクがあります。
- メッセージとフラグの値、構造体の定義は、`plugin.h` にあります。構造体のサイズとメンバーの順序は、C++ と同じにする必要があります。
- 文字列は UTF-16 で、ヌル文字で終わります。
- Rust のパニックなど、プラグインでエラーが発生すると、EmEditor が終了します。関数から戻る前に、エラーを処理してください。

## 関連項目

- [最初のプラグインを作成する (チュートリアル)](first_plugin)
- [エクスポートする関数](../exports/index)
- [メッセージ](../message/index)
