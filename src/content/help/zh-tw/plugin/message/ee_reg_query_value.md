# EE\_REG\_QUERY\_VALUE

根據 EmEditor 的設定，從登錄或一個 INI 檔案中檢索資料的特定值。您能明確地傳送該訊息或用 [Editor\_RegQueryValue](../macro/editor_regqueryvalue) 內嵌函式。

```cpp
EE_REG_QUERY_VALUE
wParam = 0;
(REG_QUERY_VALUE_INFO*)lParam = pRegQueryValueInfo;
```

## 參數

`pRegQueryValueInfo`

指標指向 [REG\_QUERY\_VALUE\_INFO 結構](../structure/reg_query_value_info)。`cbSize` 成員必須為 sizeof(REG\_QUERY\_VALUE\_INFO)；否則，該訊息不執行任何動作並返回零。

## 返回值

如果訊息成功，返回值是 ERROR\_SUCCESS。

如果訊息不成功，返回值是一個在 Winerror.h 中被定義的非零的錯誤代碼。

## 支援版本

支援 EmEditor 7.00 或之後的版本。
