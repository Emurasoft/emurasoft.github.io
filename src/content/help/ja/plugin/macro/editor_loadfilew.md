# Editor\_LoadFileW

文書を指定するファイルから読みこんで表示します。ファイル名は、Unicode文字列で指定します。このインライン関数を使うか、または
[EE\_LOAD\_FILEW メッセージ](../message/ee_load_filew) を直接送ることができます。

```cpp
BOOL Editor_LoadFileW( HWND hwnd, LOAD_FILE_INFO_EX* plfi, LPCWSTR szFileName
);
BOOL Editor_LoadFileW( HWND hwnd, LOAD_FILE_INFO_EX_V2* plfi, LPCWSTR szFileName
);
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`plfi`

[LOAD\_FILE\_INFO\_EX または LOAD\_FILE\_INFO\_EX\_V2 構造体](../structure/load_file_info) へのポインターを指定します。初期のカーソル位置を指定するには LOAD\_FILE\_INFO\_EX\_V2 を使用します。NULLを指定すると、プロパティで設定された既定値で開きます。

`szFileName`

読み込むファイル名をフルパスで指定します。存在しないファイル名を指定すると、エラーが発生します。

## 戻り値

ファイルが正常に開かれると 0 以外を返します。ファイルを開けない場合は 0 を返します。

## 例

次の例では、Windows の `hosts` ファイルを UTF-8 として開きます。エンコードの検出も行います。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szPath[MAX_PATH];
	GetSystemDirectoryW( szPath, _countof( szPath ) );
	wcscat_s( szPath, L"\\drivers\\etc\\hosts" );

	LOAD_FILE_INFO_EX lfi = { 0 };
	lfi.cbSize = sizeof( lfi );
	lfi.nCP = CODEPAGE_UTF8;
	lfi.bDetectUnicode = TRUE;
	lfi.bDetectUTF8 = TRUE;
	lfi.nFlags = LFI_ALLOW_NEW_WINDOW;   // 必要に応じて新しいタブまたはウィンドウでファイルを開く
	if( !Editor_LoadFileW( hwndView, &lfi, szPath ) ){
		MessageBoxW( hwndView, L"The file could not be opened.", L"My Plug-in", MB_OK | MB_ICONSTOP );
	}
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。
