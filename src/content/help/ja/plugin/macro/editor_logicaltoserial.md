# Editor\_LogicalToSerial

論理座標をシリアル位置に変換します。シリアル位置は、テキスト全体の先頭からの文字の位置で、0 を基底とします。改行も数えます。CR+LF は 2 文字、CR のみまたは LF のみは 1 文字と数えます。このインライン関数を使うか、または [EE\_LOGICAL\_TO\_SERIAL メッセージ](../message/ee_logical_to_serial) を直接送ることができます。

```cpp
UINT_PTR Editor_LogicalToSerial( HWND hwnd, POINT_PTR* pptLogical );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pptLogical`

論理座標を指定した [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。文書に存在する位置を指定する必要があります。行末または文書の末尾を越える位置を指定すると、正しくない値が返されます。

## 戻り値

シリアル位置を返します。

## 例

次の例では、カーソルの位置を、文書の先頭からの文字数で表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	WCHAR sz[80];
	swprintf_s( sz, L"%Iu characters are before the cursor.", Editor_LogicalToSerial( hwndView, &pt ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。
