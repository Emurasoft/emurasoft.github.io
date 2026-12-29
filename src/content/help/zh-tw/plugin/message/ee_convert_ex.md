# EE\_CONVERT\_EX

轉換字元。您能明確地傳送該訊息或用 [Editor\_Convert](../macro/editor_convert) 內嵌函式。

```cpp
EE_CONVERT_EX
wParam = (WPARAM) (CONVERT_INFO*)pInfo;
lParam = 0;
```

## 參數

`pInfo`

指定指標指向 [CONVERT\_INFO](../structure/convert_info) 結構。

## 返回值

如果訊息成功，返回值為 S\_OK，如果沒有任何變更，則為 S\_FALSE。否則，返回值為表示錯誤的 HRESULT 值。如果 `pInfo` 為 NULL 或其 `cbSize` 成員無效，返回值為 E\_INVALIDARG。

## 版本

支援 EmEditor Professional 22.1 或之後的版本。
