# Editor\_DocSaveFileW

指定する文書を指定するファイルに保存します。ファイル名は、Unicode文字列で指定します。このインライン関数を使うか、または
[EE\_SAVE\_FILEW メッセージ](../message/ee_save_filew) を直接送ることができます。

```cpp
BOOL Editor_DocSaveFileW( HWND hwnd, int iDoc, BOOL bReplace, LPWSTR szFileName );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`iDoc`

対象となるドキュメントのタブを、0 を基底とするインデックスで指定します。タブの分割ウィンドウに 2 つのドキュメントがある場合は、アクティブなドキュメントを対象とします。-1 を指定すると、現在アクティブなドキュメントを対象とします。

`bReplace`

名前を付けて保存する場合は TRUE を指定します。EmEditor が保持するファイル名と、EmEditor のウィンドウに表示されるタイトルが変更されます。コピーを保存する場合は FALSE を指定します。EmEditor が保持するファイル名は変更されません。

`szFileName`

保存するファイル名をフルパスで指定します。このパラメーターが NULL の場合、「名前を付けて保存」ダイアログ ボックスが表示され、ユーザーにファイル名を指定させます。

## 戻り値

成功すると 0 以外を返します。失敗すると 0 を返します。

## 例

次の例では、すべてのタブの文書のコピーを、`copy1.txt`、`copy2.txt` のような名前で `Temp` フォルダーに保存します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const int nDocs = (int)Editor_Info( hwndView, EI_GET_DOC_COUNT, FLAG_TAB_INDEX );
	for( int i = 0; i < nDocs; i++ ){
		WCHAR szPath[MAX_PATH], szName[40];
		GetTempPathW( _countof( szPath ), szPath );
		swprintf_s( szName, L"copy%d.txt", i + 1 );
		wcscat_s( szPath, szName );
		Editor_DocSaveFileW( hwndView, i, FALSE, szPath );
	}
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

EmEditor Professional Version 5.00 以上で利用できます。
