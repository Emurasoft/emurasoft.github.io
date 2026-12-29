# Editor\_InsertA

カーソル位置にANSI文字列を挿入します。既存の文字列は上書きしません。このインライン関数を使うか、または [EE\_INSERT\_STRINGAメッセージ](../message/ee_insert_stringa) を直接送ることができます。

```cpp
void Editor_InsertA( HWND hwnd, LPCSTR szString, bool bKeepDestReturnType = false );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`szString`

挿入する文字列を指定します。

`bKeepDestReturnType`

挿入先の改行コード （CR のみ、LF のみ、または CR + LF) が保持されることを指定します。このパラメーターが省略されると、EmEditor は szString のパラメーターで指定された改行コードを保持します。

## 戻り値

戻り値は利用されません。

## バージョン

bKeepDestReturnType パラメーターは、EmEditor Version 7.00 以上で利用できます。
