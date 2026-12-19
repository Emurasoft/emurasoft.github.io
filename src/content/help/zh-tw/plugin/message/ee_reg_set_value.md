# EE\_REG\_SET\_VALUE

根據 EmEditor 的設定，設一個值到登錄或一個 INI 檔案中。您能明確地傳送該訊息或用 [Editor\_RegSetValue](../macro/editor_regsetvalue) 內嵌函式。

```cpp
EE_REG_SET_VALUE
wParam = 0;
(REG_SET_VALUE_INFO*)lParam = pRegSetValueInfo;
```

## 參數

`pRegSetValueInfo`

指標指向 [REG\_SET\_VALUE\_INFO 結構](../structure/reg_set_value_info)。`cbSize` 成員必須為 sizeof(REG\_SET\_VALUE\_INFO)；否則，該訊息不執行任何動作並返回零。

## 返回值

如果訊息成功，返回值是 ERROR\_SUCCESS。

如果訊息不成功，返回值是一個在 Winerror.h 中被定義的非零的錯誤代碼。

## 支援版本

支援 EmEditor 7.00 或之後的版本。
