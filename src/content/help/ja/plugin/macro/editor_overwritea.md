# Editor\_OverwriteA

カーソル位置にANSI文字列を上書きします。このインライン関数を使うか、または [EE\_INSERT\_STRINGAメッセージ](../message/ee_insert_stringa) を直接送ることができます。

```cpp
void Editor_OverwriteA( HWND hwnd, LPCSTR szString, bool bKeepDestReturnType = false );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`szString`

上書きする文字列を指定します。

`bKeepDestReturnType`

上書き先の改行コード （CR のみ、LF のみ、または CR + LF) が保持されることを指定します。このパラメーターが省略されると、EmEditor は szString のパラメーターで指定された改行コードを保持します。

## 戻り値

戻り値は利用されません。

## バージョン

bKeepDestReturnType パラメーターは、EmEditor Version 7.00 以上で利用できます。
