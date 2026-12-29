# Editor\_FindInFiles

指定するパスの複数のファイルから文字列を検索します。検索したファイルの一覧は現在のウィンドウに表示されます。ファイルを保存していない場合は、ファイルを保存するかどうかを選択するメッセージ ボックスが表示されます。このインライン関数を使うか、または
[EE\_FIND\_IN\_FILESW メッセージ](../message/ee_find_in_filesw) を直接送ることができます。

FLAG\_FIND\_OUTPUT、FLAG\_FIND\_OPEN\_DIRECT、または FLAG\_FIND\_OPEN\_FILTER が指定されている場合、現在の文書は変更されません。

```cpp
BOOL Editor_FindInFiles( HWND hwnd, GREP_INFO_EX* pGrepInfo );
```

このインライン関数は、C++ でのみ利用できます。

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウハンドルを指定します。

`pGrepInfo`

[GREP\_INFO\_EX 構造体](../structure/grep_info_ex) へのポインターを指定します。

## 戻り値

成功すると TRUE を返します。ユーザーが処理を中止した場合、またはエラーが発生した場合は FALSE を返します。

## 例

次の例では、フォルダーの `*.txt` ファイルから `TODO` を検索し、結果を現在のウィンドウに、現在の文書の代わりに表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	GREP_INFO_EX gi = { 0 };
	gi.cbSize = sizeof( gi );
	gi.nCP = CODEPAGE_UTF8;
	gi.nFlags = FLAG_FIND_CASE | FLAG_FIND_RECURSIVE | FLAG_FIND_IGNORE_BINARY;
	gi.pszFind = L"TODO";
	gi.pszPath = L"C:\\Projects\\*.txt";
	Editor_FindInFiles( hwndView, &gi );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

EmEditor Professional v15.7 以上で利用できます。
