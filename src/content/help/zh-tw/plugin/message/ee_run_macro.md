# EE\_RUN\_MACRO

執行一個巨集。您能明確地傳送該訊息或用 [Editor\_RunMacro](../macro/editor_runmacro)
內嵌函式。

```cpp
EE_RUN_MACRO
wParam = 0;
lParam = (LPARAM) (RUN_MACRO_INFO*) pRMI;
```

## 參數

`pRMI`

指標指向 [RUN\_MACRO\_INFO](../structure/run_macro_info) 結構。

## 返回值

返回值是下列值之一。

| 值 | 含義 |
| --- | --- |
| S\_OK | 成功。 |
| S\_FALSE | 存在一個巨集錯誤，如語法錯誤。 |
| S\_EDIT\_TEMP | 存在一個巨集錯誤，但無法開啟原始碼來編輯因為原始碼不是一個文字檔案。呼叫方應當用被按照 ptErrorPos 參數提供的資訊設定的游標位置來開啟原始檔案。 |
| E\_FAIL | 存在一個嚴重錯誤。 |

## 支援版本

支援 EmEditor 9.00 或之後的版本。
