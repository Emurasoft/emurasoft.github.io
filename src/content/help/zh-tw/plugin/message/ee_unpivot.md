# EE\_UNPIVOT

透過壓平合併 CSV 資料將欄轉換為列。您能明確地傳送該訊息或用 [Editor\_Unpivot](../macro/editor_unpivot) 內嵌函式。

```cpp
EE_UNPIVOT
wParam = (WPARAM)(UNPIVOT_INFO*)pInfo;
lParam = 0;
```

## 參數

`pInfo`

指定指標指向 [UNPIVOT\_INFO](../structure/unpivot_info) 結構。

## 返回值

如果失敗，則返回值為負值。

## 支援版本

支援 EmEditor Professional 21.4 或之後的版本。
