# Editor\_ReplaceInFiles

指定するパスの複数のファイルから文字列を置換します。このメッセージを直接送るか、または
[EE\_REPLACE\_IN\_FILESW メッセージ](../message/ee_replace_in_filesw) を使うことができます。

```cpp
BOOL Editor_ReplaceInFiles( HWND hwnd, GREP_INFO_EX* pGrepInfo );
```

このインライン関数は、plugin.h をインクルードする前に `EE_STRICT` が定義されている場合のみ利用できます。

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウハンドルを指定します。

`pGrepInfo`

[GREP\_INFO\_EX 構造体](../structure/grep_info_ex) へのポインターを指定します。

## 戻り値

ユーザーが処理を中止した場合 FALSE を返します。そうでなければ 0 以外の値を返します。

## 例

次の例では、フォルダーの `*.txt` ファイルの `2025` を `2026` に置換します。元のファイルは、バックアップ フォルダーにコピーされます。このフォルダーは、あらかじめ作成しておく必要があります。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	GREP_INFO_EX gi = { 0 };
	gi.cbSize = sizeof( gi );
	gi.nCP = CODEPAGE_UTF8;
	gi.nFlags = FLAG_FIND_IGNORE_BINARY | FLAG_REPLACE_BACKUP;
	gi.pszFind = L"2025";
	gi.pszReplace = L"2026";
	gi.pszPath = L"C:\\Projects\\*.txt";
	gi.pszBackupPath = L"C:\\Projects\\Backup";
	if( Editor_ReplaceInFiles( hwndView, &gi ) ){
		WCHAR sz[80];
		swprintf_s( sz, L"%llu strings were replaced.", gi.nTotalCount );
		MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
	}
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

EmEditor Professional v15.7 以上で利用できます。
