# Editor\_GetWord

カーソル位置の単語を返します。このインライン関数を使うか、または
[EE\_GET\_WORD メッセージ](../message/ee_get_word) を直接送ることができます。

```cpp
UINT_PTR Editor_GetWord( HWND hwnd, UINT_PTR nBufferSize, LPWSTR szBuffer );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nBufferSize`

テキストを取得するバッファーのサイズを文字単位で指定します。文字列終端のヌル文字を含めます。

`szBuffer`

テキストを取得するバッファーへのポインターを指定します。

## 戻り値

バッファーに必要なサイズを、終端の NULL 文字を含めて文字単位で返します。`nBufferSize` がこのサイズより小さい場合、バッファーには単語全体が入らず、空になることもあります。Version 26.5.3 以前では、高速ビュー モードでテキストが選択されている場合、単語の代わりに選択テキストが取得されます。

## 例

次の例では、カーソル位置の単語を表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetWord( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // 単語がない
	std::vector<WCHAR> buf( nSize );
	Editor_GetWord( hwndView, nSize, buf.data() );
	MessageBoxW( hwndView, buf.data(), L"My Plug-in", MB_OK );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

EmEditor Version 10.00 以上で利用できます。
