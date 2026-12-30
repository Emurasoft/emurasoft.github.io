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
| S\_OK | 巨集已執行。如果巨集中發生錯誤，EmEditor 會在對話方塊中顯示錯誤，返回值也是 S\_OK。 |
| S\_ASYNC | 巨集已啟動，但尚未結束。只有在沒有指定 MACRO\_SYNC\_ONLY 時才會返回此值。 |
| S\_EDIT\_TEMP | 發生巨集錯誤，使用者在對話方塊中按一下 **編輯**，但原始碼不在文字檔案中。呼叫方應當開啟原始檔案，並按照 ptErrorPos 參數提供的資訊設定游標位置。 |
| E\_FAIL 或其他負值 | 無法執行巨集。 |

如果沒有指定 MACRO\_SYNC\_ONLY，函式可能會在巨集結束之前返回。此時不會返回錯誤位置和輸出字串。

## 支援版本

支援 EmEditor 9.00 或之後的版本。
