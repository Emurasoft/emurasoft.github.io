# EE\_INFO\_EX

檢索或設定用於 EmEditor 的資訊參數之一的值。您能明確地傳送該訊息或用 [Editor\_DocInfoEx](../macro/editor_docinfoex) 內嵌函式。

```cpp
EE_INFO_EX
wParam = (WPARAM)(INFO_EX_DATA*)pInfo;
lParam = 0;
```

## 參數

`pInfo`

指標指向 [**INFO\_EX\_DATA** 結構](../structure/info_ex_data)。

## 返回值

取決於指定的參數。

## 支援版本

支援 EmEditor Professional v21.8 或之後的版本。
