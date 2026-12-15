# EE\_GET\_ACTIVE\_STRING

檢索使用中的字串。您能明確地發送該消息或用 [Editor\_GetActiveString](../macro/editor_getactivestring) 內嵌函式。

```cpp
EE_GET_ACTIVE_STRING
wParam = (WPARAM) 0;
lParam = (LPARAM) (ACTIVE_STRING_INFO*) pInfo;
```

## 參數

`pInfo`

指標指向 [ACTIVE\_STRING\_INFO](../structure/active_string_info) 結構。

## 返回值

返回要檢索包含終止 NULL 字元的使用中的字串所需的緩衝區字元數。

## 版本

支援 EmEditor Professional Version 16.9 或之後的版本。
