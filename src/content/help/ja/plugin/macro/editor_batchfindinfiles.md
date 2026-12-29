# Editor\_BatchFindInFiles

指定するパスの複数のファイルから複数の文字列を検索します。検索したファイルの一覧は現在のウィンドウに表示されます。ファイルを保存していない場合は、ファイルを保存するかどうかを選択するメッセージ ボックスが表示されます。このインライン関数を使うか、または
[EE\_FIND\_IN\_FILESW](../message/ee_find_in_filesw) メッセージを直接送ることができます。

FLAG\_FIND\_OUTPUT、FLAG\_FIND\_OPEN\_DIRECT、または FLAG\_FIND\_OPEN\_FILTER が指定されている場合、現在の文書は変更されません。

```cpp
BOOL Editor_BatchFindInFiles( HWND hwnd, FIND_REPLACE_INFO* pBatchArray, BATCH_GREP_INFO* pBatchGrepInfo );
```

このインライン関数は、C++ でのみ利用できます。

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウハンドルを指定します。

`pBatchArray`

[FIND\_REPLACE\_INFO 構造体](../structure/find_replace_info) の配列へのポインターを指定します。

`pBatchGrepInfo`

[BATCH\_GREP\_INFO 構造体](../structure/batch_grep_info) へのポインターを指定します。

## 戻り値

成功すると TRUE を返します。ユーザーが処理を中止した場合、またはエラーが発生した場合は FALSE を返します。

## 例

次の例では、フォルダーの `*.txt` ファイルから、2 つの文字列を一度に検索します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LPCWSTR aFind[] = { L"TODO", L"FIXME" };
	FIND_REPLACE_INFO aInfo[_countof( aFind )] = { 0 };
	for( int i = 0; i < _countof( aFind ); i++ ){
		aInfo[i].cbSize = sizeof( FIND_REPLACE_INFO );
		aInfo[i].nFlags = FLAG_FIND_CASE;
		aInfo[i].pszFind = aFind[i];
	}
	BATCH_GREP_INFO bgi = { 0 };
	bgi.cbSize = sizeof( bgi );
	bgi.nBatchCount = _countof( aInfo );
	bgi.nBatchFlags = FLAG_FIND_RECURSIVE | FLAG_FIND_IGNORE_BINARY;
	bgi.pszPath = L"C:\\Projects\\*.txt";
	bgi.nCP = CODEPAGE_UTF8;
	Editor_BatchFindInFiles( hwndView, aInfo, &bgi );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

EmEditor Professional v20.0 以上で利用できます。
