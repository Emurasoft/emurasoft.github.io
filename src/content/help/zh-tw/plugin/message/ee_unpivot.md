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

在 26.5.3 和更早的版本中，只要參數有效，即使轉換本身失敗，返回值也是 S\_OK。

在快速檢視模式中，返回值為 E\_NOTIMPL。

## 支援版本

支援 EmEditor Professional 21.4 或之後的版本。
