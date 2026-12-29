# Editor\_InsertFileW

指定するファイルの中身をカーソル位置に挿入します。ファイル名は、Unicode文字列で指定します。このインライン関数を使うか、または
[EE\_INSERT\_FILEW メッセージ](../message/ee_insert_filew) を直接送ることができます。

テキストが選択されている場合は、選択範囲がファイルの中身に置き換えられます。

```cpp
BOOL Editor_InsertFileW( HWND hwnd, LOAD_FILE_INFO_EX* plfi, LPCWSTR
szFileName );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`plfi`

[LOAD\_FILE\_INFO\_EX 構造体](../structure/load_file_info) へのポインターを指定します。NULLを指定すると、現在の構成のエンコードでファイルを挿入します。

`szFileName`

読み込むファイル名をフルパスで指定します。存在しないファイル名を指定すると、エラーが発生します。

## 戻り値

ファイルが存在しない場合は 0 を返します。それ以外の場合は、EmEditor がファイルを読み取れなかった場合でも、通常は 0 以外を返します。

## 例

次の例では、ファイルの内容を、文書のカーソル位置に挿入します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szPath[MAX_PATH];
	ExpandEnvironmentStringsW( L"%APPDATA%\\signature.txt", szPath, _countof( szPath ) );

	LOAD_FILE_INFO_EX lfi = { 0 };
	lfi.cbSize = sizeof( lfi );
	lfi.nCP = CODEPAGE_UTF8;
	lfi.bDetectUnicode = TRUE;
	lfi.bDetectUTF8 = TRUE;
	if( !Editor_InsertFileW( hwndView, &lfi, szPath ) ){
		MessageBoxW( hwndView, L"The file could not be inserted.", L"My Plug-in", MB_OK | MB_ICONSTOP );
	}
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。
