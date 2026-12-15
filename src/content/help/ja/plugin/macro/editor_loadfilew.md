# Editor\_LoadFileW

文書を指定するファイルから読みこんで表示します。ファイル名は、Unicode文字列で指定します。このインライン関数を使うか、または
[EE\_LOAD\_FILEW メッセージ](../message/ee_load_filew) を直接送ることができます。

```cpp
BOOL Editor_LoadFileW( HWND hwnd, LOAD_FILE_INFO_EX* pLoadFileInfo, LPCWSTR szFileName
);
BOOL Editor_LoadFileW( HWND hwnd, LOAD_FILE_INFO_EX_V2* pLoadFileInfo, LPCWSTR szFileName
);
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pLoadFileInfo`

[LOAD\_FILE\_INFO\_EX または LOAD\_FILE\_INFO\_EX\_V2 構造体](../structure/load_file_info) へのポインターを指定します。初期のカーソル位置を指定するには LOAD\_FILE\_INFO\_EX\_V2 を使用します。NULLを指定すると、プロパティで設定された既定値で開きます。

`szFileName`

読み込むファイル名をフルパスで指定します。存在しないファイル名を指定すると、エラーが発生します。

## 戻り値

成功すると 0 以外を返します。失敗すると 0 を返します。
