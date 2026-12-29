# EE\_CONVERT\_CSV

現在の文書のCSV形式を変換します。このメッセージを直接送るか、または [Editor\_ConvertCsv インライン関数](../macro/editor_convertcsv) を使うことができます。

```cpp
EE_CONVERT_CSV
wParam = (WPARAM)(CONVERT_CSV_INFO*)pInfo;
lParam = 0;
```

## パラメーター

`pInfo`

[CONVERT\_CSV\_INFO 構造体](../structure/convert_csv_info) へのポインターを指定します。

## 戻り値

成功すると S\_OK を返します。

高速ビュー モードでは、E\_NOTIMPL を返します。

## バージョン

EmEditor Professional Version 19.8 以上で利用できます。
