# Editor\_SaveFileW

現在アクティブな文書を指定するファイルに保存します。ファイル名は、Unicode文字列で指定します。このインライン関数を使うか、または
[EE\_SAVE\_FILEW メッセージ](../message/ee_save_filew) を直接送ることができます。

```cpp
BOOL Editor_SaveFileW( HWND hwnd, BOOL bReplace, LPWSTR szFileName );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`bReplace`

名前を付けて保存する場合は TRUE を指定します。EmEditor が保持するファイル名と、EmEditor のウィンドウに表示されるタイトルが変更されます。コピーを保存する場合は FALSE を指定します。EmEditor が保持するファイル名は変更されません。

`szFileName`

保存するファイル名をフルパスで指定します。このパラメーターが NULL の場合、「名前を付けて保存」ダイアログ ボックスが表示され、ユーザーにファイル名を指定させます。

## 戻り値

成功すると 0 以外を返します。失敗すると 0 を返します。

## 例

次の例では、文書のコピーを `Temp` フォルダーに保存します。文書の名前は変わりません。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szPath[MAX_PATH];
	GetTempPathW( _countof( szPath ), szPath );
	wcscat_s( szPath, L"copy.txt" );   // GetTempPathW() は末尾に円記号 (バックスラッシュ) を付ける
	if( !Editor_SaveFileW( hwndView, FALSE, szPath ) ){
		MessageBoxW( hwndView, L"The copy could not be saved.", L"My Plug-in", MB_OK | MB_ICONSTOP );
	}
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。
