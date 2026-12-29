# Editor\_GetPageSize

1ページのサイズを取得します。このインライン関数を使うか、または [EE\_GET\_PAGE\_SIZE](../message/ee_get_page_size) メッセージを直接送ることができます。

```cpp
void Editor_GetPageSize( HWND hwnd, SIZE_PTR* psizePage );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`psizePage`

1ページに表示できる行数と桁数を表す [SIZE\_PTR 構造体](../structure/size_ptr) へのポインターを指定します。

## 戻り値

戻り値は利用されません。

## 例

次の例では、ウィンドウに表示できる行数を表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	SIZE_PTR size;
	Editor_GetPageSize( hwndView, &size );
	WCHAR sz[80];
	swprintf_s( sz, L"%Id lines and %Id columns fit in the window.", size.cy, size.cx );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。
