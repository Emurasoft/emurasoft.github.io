# EE\_CONVERT\_CSV

轉換目前的文件的 CSV 格式。您能明確地傳送該訊息或用 [Editor\_ConvertCsv](../macro/editor_convertcsv) 內嵌函式。

```cpp
EE_CONVERT_CSV
wParam = (WPARAM)(CONVERT_CSV_INFO*)pInfo;
lParam = 0;
```

## 參數

`pInfo`

指定指標指向 [CONVERT\_CSV\_INFO](../structure/convert_csv_info) 結構。

## 返回值

如果成功，返回值為 S\_OK。

在快速檢視模式中，返回值為 E\_NOTIMPL。

## 版本

支援 EmEditor Professional 19.8 或之後的版本。
