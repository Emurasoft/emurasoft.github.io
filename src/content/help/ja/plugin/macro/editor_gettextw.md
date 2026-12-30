# Editor\_GetTextW

文書のテキストを取得します。文書に含まれる UTF-16 文字が `0x7fffffff` 文字を超える場合、このテキストはその長さに切り詰められます。高速ビュー モードでは、そのような文書のテキストは取得されず、戻り値は 0 になります。このインライン関数を使うか、または [EE\_GET\_TEXTW メッセージ](../message/ee_get_textw) を直接送ることができます。

```cpp
UINT_PTR Editor_GetTextW( HWND hwnd, UINT_PTR nBufferSize, LPWSTR szBuffer );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nBufferSize`

テキストを取得するバッファーのサイズを文字単位で指定します。文字列終端のヌル文字を含めます。

`szBuffer`

テキストを取得するバッファーへのポインターを指定します。

## 戻り値

`nBufferSize` が 0 の場合、終端のヌル文字を含めた、必要なバッファーのサイズを `WCHAR` 要素単位で返します。文書に `0x7fffffff` を超える UTF-16 コード単位が含まれている場合、戻り値は `0x80000000` (高速ビュー モードでは 0) になります。

`nBufferSize` が 0 以外の場合、バッファーにコピーされた `WCHAR` 要素の数を返します。この数には終端のヌル文字が含まれますが、高速ビューでは含まれません。コピーされたテキストは必ずヌル文字で終わるので、長さを取得するには `wcslen()` を使用してください。バッファーが小さすぎる場合、テキストは途中で切り捨てられます。Version 26.5.3 以前では、この場合、高速ビュー モードを除いて、0 が返され、テキストは不完全になります。

エラーが発生した場合、または文書を開いている途中、保存している途中、あるいは CSV の検証を実行している途中の場合は 0 を返します。

## 例

次の例では、文書全体の文字列を取得し、文字数を表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	// 最初にバッファーのサイズを取得する。終端のヌル文字を含む。
	const UINT_PTR nSize = Editor_GetTextW( hwndView, 0, NULL );
	if( nSize == 0 )  return;
	std::vector<WCHAR> buf( nSize );
	if( Editor_GetTextW( hwndView, nSize, buf.data() ) == 0 )  return;

	WCHAR sz[80];
	swprintf_s( sz, L"The document has %Iu characters, including newlines.", wcslen( buf.data() ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 26.2.7 以上で利用できます。
