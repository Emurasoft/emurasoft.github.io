# Editor\_GetLineW

指定する行のUnicodeテキストを取得します。このインライン関数を使うか、または [EE\_GET\_LINEW](../message/ee_get_linew) メッセージを直接送ることができます。

```cpp
UINT_PTR Editor_GetLineW( HWND hwnd, GET_LINE_INFO* pGetLineInfo, LPWSTR szString );
UINT_PTR Editor_GetLineW( HWND hwnd, HEEDOC hDoc, UINT_PTR yLine, LPWSTR pBuf, UINT_PTR cchBuf, UINT flags, BYTE byteCrLf );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pGetLineInfo`

[GET\_LINE\_INFO 構造体](../structure/get_line_info) へのポインターを指定します。

`szString`

テキストを取得するバッファーへのポインターを指定します。

`hDoc`

対象となる文書へのハンドルを指定します。NULL を指定すると、現在アクティブな文書を対象とします。

`yLine`

取得したいテキストの 0 を基底とする行番号を指定します。存在する行を指定する必要があります。

`pBuf`

テキストを取得するバッファーへのポインターを指定します。

`cchBuf`

`pBuf` パラメーターで、テキストを取得するバッファーに格納することができる文字列の文字数を終端 Null
文字を含めて指定します。 0 を指定すると、バッファーに必要な文字数を返すように指定することになります。

`flags`

下位ワードは、次のフラグの組み合わせを指定します。

| 定数 | 説明 |
| --- | --- |
| FLAG\_LOGICAL | `yLine` パラメーターを論理座標で指定します。このフラグがない場合は表示座標になります |
| FLAG\_WITH\_CRLF | 行の改行コードを結果のテキストに追加します。Version 26.5.3 以前では、FLAG\_LOGICAL を指定しない場合、文書の最後の行にも CR+LF が追加されます。 |

上位ワードは無視されます。対象となる文書は `hDoc` パラメーターで指定します。

`byteCrLf`

このパラメーターは使用されません。値渡しのため、このオーバーロードでは行の改行コードを取得できません。改行コードを取得するには、[GET\_LINE\_INFO](../structure/get_line_info) 構造体を使うオーバーロードを使用し、その `flags` フィールドに FLAG\_LOGICAL と FLAG\_GET\_CRLF\_BYTE を指定します。

## 戻り値

`cchBuf` に 0 を指定した場合、バッファーに必要なサイズを文字単位で返します。 `cchBuf`
が 0 以外の場合は利用されません。

## 例

次の例では、文書の空の行を数えます。プラグインでは、行番号は 0 から始まります。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	UINT_PTR nEmpty = 0;
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	std::vector<WCHAR> buf;
	for( UINT_PTR y = 0; y < nLines; y++ ){
		GET_LINE_INFO gli = { 0 };
		gli.flags = FLAG_LOGICAL;
		gli.yLine = y;
		gli.cch = Editor_GetLineW( hwndView, &gli, NULL );   // バッファーのサイズ
		buf.resize( gli.cch + 1 );
		buf[0] = L'\0';
		Editor_GetLineW( hwndView, &gli, buf.data() );
		if( buf[0] == L'\0' )  nEmpty++;
	}

	WCHAR sz[80];
	swprintf_s( sz, L"%Iu of %Iu lines are empty.", nEmpty, nLines );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。
