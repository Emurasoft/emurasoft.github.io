# Editor\_InsertW

現在使用しているカーソルでユニコードの文字列を挿入します。すでに存在している文字列に上書きはしません。このインライン関数を使うか、または
[EE\_INSERT\_STRINGW メッセージ](../message/ee_insert_stringw) を直接送ることができます。

```cpp
void Editor_InsertW( HWND hwnd, LPCWSTR szString, bool bKeepDestReturnType = false );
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

EmEditor Version 7.00 以上で利用できます。
