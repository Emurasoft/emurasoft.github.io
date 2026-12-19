# EE\_GET\_ATTR

在指定位置檢索組態與屬性。您能明確地傳送該訊息或用 [Editor\_GetAttr](../macro/editor_getattr) 內嵌函式。

```cpp
EE_GET_ATTR
wParam = 0;
lParam = (LPARAM) (ATTR_INFO*) pAI;
```

## 參數

`pAI`

指標指向 [ATTR\_INFO](../structure/attr_info) 結構。

## 返回值

返回值是 TRUE 如果成功，或 FALSE 如果不成功。

## 支援版本

支援 EmEditor 9.00 或之後的版本。
