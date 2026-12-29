# Editor\_GetOutputString

アウトプット バーにあるテキストを取得します。このインライン関数を使うか、または [EE\_GET\_OUTPUT\_STRING](../message/ee_get_output_string) メッセージを直接送ることができます。

```cpp
UINT Editor_GetOutputString( HWND hwnd, UINT cchBuf, LPWSTR pBuf );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`cchBuf`

バッファーのサイズを、終端 NULL 文字を含めて文字単位で指定します。

`pBuf`

テキストを格納するバッファーへのポインターを指定します。

## 戻り値

`cchBuf` が 0 または `pBuf` が NULL の場合、戻り値は、テキストを取得するために必要なバッファーのサイズ (終端 NULL 文字を含めた文字数) になります。それ以外の場合、戻り値は、コピーした文字数 (終端 NULL 文字を含む) になります。アウトプット バーが作成されていない場合、戻り値は 0 になります。

## 例

次の例では、アウトプット バーの文字列を文書に挿入します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT cch = Editor_GetOutputString( hwndView, 0, NULL );
	if( cch <= 1 )  return;   // アウトプット バーが空か、まだ開かれていない
	std::vector<WCHAR> buf( cch );
	Editor_GetOutputString( hwndView, cch, buf.data() );
	Editor_InsertW( hwndView, buf.data() );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 9.00 以上で利用できます。
