# Editor\_Unpivot

CSV データを平らにして行に変換します。このインライン関数を使うか、または [EE\_UNPIVOT](../message/ee_unpivot) メッセージを直接送ることができます。

```cpp
HRESULT Editor_PivotTable( HWND hwnd, int iRow, int iColumn, int iValue, UINT nFlags, UINT nSortRow, UINT nSortColumn, LPCWSTR pszLocale, LPCWSTR pszTotalRowLabel, LPCWSTR pszTotalColLabel, int nDecimalPlaces );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nFlags`

使用されません。0 である必要があります。

`pszSelect`

ピボット解除する列を選択する文字列を指定します。例: "2-5"、"3-"、"1,3,5"。このフィールドは空にすることができません。

`pszAttrLabel`

属性として作成される列のヘディングのラベルを指定します。

`pszValueLabel`

値として作成される列のヘディングのラベルを指定します。

`nFooter`

フッターの行数を指定します。フッターの領域は変換されません。

## 戻り値

失敗すると負の値を返します。

## バージョン

Version 21.4 以上で利用できます。
