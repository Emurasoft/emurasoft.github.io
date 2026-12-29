# Editor\_BatchReplaceInFiles

指定するパスの複数のファイルから複数の文字列を置換します。このインライン関数を使うか、または
[EE\_REPLACE\_IN\_FILESW](../message/ee_replace_in_filesw) メッセージを直接送ることができます。

```cpp
BOOL Editor_BatchReplaceInFiles( HWND hwnd, FIND_REPLACE_INFO* pBatchArray, BATCH_GREP_INFO* pGrepInfo );
```

このインライン関数は、plugin.h をインクルードする前に `EE_STRICT` が定義されている場合のみ利用できます。

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウハンドルを指定します。

`pBatchArray`

[FIND\_REPLACE\_INFO 構造体](../structure/find_replace_info) の配列へのポインターを指定します。

`pGrepInfo`

[BATCH\_GREP\_INFO 構造体へのポインターを指定します。](../structure/batch_grep_info)

## 戻り値

ユーザーが処理を中止した場合 FALSE を返します。そうでなければ 0 以外の値を返します。

## 例

次の例では、フォルダーの `*.txt` ファイルの 2 つの単語を置換します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LPCWSTR aPairs[][2] = { { L"colour", L"color" }, { L"grey", L"gray" } };
	FIND_REPLACE_INFO aInfo[_countof( aPairs )] = { 0 };
	for( int i = 0; i < _countof( aPairs ); i++ ){
		aInfo[i].cbSize = sizeof( FIND_REPLACE_INFO );
		aInfo[i].nFlags = FLAG_FIND_CASE | FLAG_FIND_ONLY_WORD;
		aInfo[i].pszFind = aPairs[i][0];
		aInfo[i].pszReplace = aPairs[i][1];
	}
	BATCH_GREP_INFO bgi = { 0 };
	bgi.cbSize = sizeof( bgi );
	bgi.nBatchCount = _countof( aInfo );
	bgi.nBatchFlags = FLAG_FIND_IGNORE_BINARY | FLAG_REPLACE_BACKUP;
	bgi.pszPath = L"C:\\Projects\\*.txt";
	bgi.pszBackupPath = L"C:\\Projects\\Backup";
	bgi.nCP = CODEPAGE_UTF8;
	if( Editor_BatchReplaceInFiles( hwndView, aInfo, &bgi ) ){
		WCHAR sz[80];
		swprintf_s( sz, L"%llu strings were replaced.", bgi.nTotalCount );
		MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
	}
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

EmEditor Professional v20.0 以上で利用できます。
