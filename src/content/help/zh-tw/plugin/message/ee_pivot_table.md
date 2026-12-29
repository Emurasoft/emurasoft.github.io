# EE\_PIVOT\_TABLE

在 CSV 文件中建立樞紐分析表。您能明確地傳送該訊息或用 [Editor\_PivotTable](../macro/editor_pivottable) 內嵌函式。

```cpp
EE_PIVOT_TABLE
wParam = (WPARAM)(PIVOT_TABLE_INFO*)pInfo;
lParam = 0;
```

## 參數

`pInfo`

指定指向 [PIVOT\_TABLE\_INFO](../structure/pivot_table_info) 結構的指標。

## 返回值

如果失敗，則返回值為負值。

在快速檢視模式中，返回值為 E\_NOTIMPL。

## 支援版本

支援 EmEditor Professional 21.4 或之後的版本。
