# Editor\_SetOutlineLevel

指定する論理行のアウトラインのレベルを設定します。このインライン関数を使うか、または
[EE\_SET\_OUTLINE\_LEVEL](../message/ee_set_outline_level) メッセージを直接送ることができます。

```cpp
int Editor_SetOutlineLevel( HWND hwnd, INT_PTR nLogicalLine, int nLevel );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nLogicalLine`

アウトラインのレベルを設定したい論理行を指定します。最初の行は 0 です。

`nLevel`

アウトラインのレベルを指定します。最初のレベルは 0、最大のレベルは 31 です。レベルを表示するには、レベルを設定した後に [`Editor_ShowOutline`](editor_showoutline) を呼び出してください。

## 戻り値

指定する論理行の以前のアウトラインのレベルを返します。エラーが発生すると -1 を返します。ディスク モードで開かれた文書 (EI\_IS\_LARGE\_DOC が TRUE を返す文書) の場合、または高速ビュー モードの場合もエラーになります。

EmEditor のアウトライン バーまたはアウトライン ガイドが開いている場合は、EmEditor が自動的にレベルを計算し、設定したレベルを置き換えます。

## 例

次の例では、文書のアウトラインを作成します。`# ` で始まる行をセクション、`## ` で始まる行をサブセクションとします。次の行のレベルのほうが高い場合、その行を折りたたむことができます。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{

	int nLevel = 0;   // 直前の見出しの下にある文字列のレベル
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	for( UINT_PTR y = 0; y < nLines; y++ ){
		WCHAR sz[8] = { 0 };
		GET_LINE_INFO gli = { 0 };
		gli.flags = FLAG_LOGICAL;
		gli.yLine = y;
		gli.cch = _countof( sz );   // 行の先頭だけで十分
		Editor_GetLineW( hwndView, &gli, sz );
		if( wcsncmp( sz, L"# ", 2 ) == 0 ){
			Editor_SetOutlineLevel( hwndView, y, 0 );
			nLevel = 1;
		}
		else if( wcsncmp( sz, L"## ", 3 ) == 0 ){
			Editor_SetOutlineLevel( hwndView, y, 1 );
			nLevel = 2;
		}
		else {
			Editor_SetOutlineLevel( hwndView, y, nLevel );
		}
	}
	Editor_ShowOutline( hwndView, SHOW_OUTLINE_SHOW );   // displays the new levels
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 6.00 以上で利用できます。
