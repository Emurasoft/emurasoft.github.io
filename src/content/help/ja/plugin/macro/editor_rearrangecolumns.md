# Editor\_RearrangeColumns

CSV 列を再配置します。このインライン関数を使うか、または [EE\_REARRANGE\_COLUMNS](../message/ee_rearrange_columns)
メッセージを直接送ることができます。

```cpp
HRESULT Editor_RearrangeColumns( HWND hwnd, UINT nColumnArraySize, const int* piColumn );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nColumnArraySize`

`piColumn` パラメーターに指定する列の数を指定します。

`piColumn`

再配置する列の順番を示す整数の配列を指定します。例えば、「0, 2, 4」は、元の CSV 文書の 1番目、3番目、5番目の列を結果に含めることを示します。

## 戻り値

戻り値は HRESULT 値になります。0 以上の整数は成功を意味し、0 未満の整数は失敗を意味します。
