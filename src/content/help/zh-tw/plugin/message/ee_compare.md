# EE\_COMPARE

比較兩個文件。您能明確地傳送該訊息或用 [Editor\_Compare](../macro/editor_compare) 內嵌函式。

```cpp
EE_COMPARE
wParam = (WPARAM) (COMPARE_INFO*) pCompareInfo;
lParam = 0;
```

## 參數

`pCompareInfo`

指標指向 [COMPARE\_INFO](../structure/compare_info) 結構。

## 返回值

返回值可以是以下值之一。 如果發生錯誤，返回值為負值。

| 值 | 含義 |
| --- | --- |
| E\_DOCUMENT\_1\_NOT\_FOUND | 找不到第一個文件。 |
| E\_DOCUMENT\_2\_NOT\_FOUND | 找不到第二個文件。 |
| E\_FAIL | 未指定的錯誤。 |
| E\_NOT\_MDI | 必須啟用 Tab。 |
| E\_ABORT | 被使用者中止。 |
| E\_INVALIDARG | 旗標的組合無效。 |
| S\_OK | 已重設比較 (COMPARE\_RESET)，或已顯示文件而不進行比較 (COMPARE\_SYNC\_SCROLL\_ONLY 或 COMPARE\_SPLIT\_VIEW\_ONLY)。 |
| S\_DIFF | 兩個文件不相同。 |
| E\_DIFF | 兩個文件不相同。如果指定了 COMPARE\_QUICK 且行數不同，則會返回此負值，而不是 S\_DIFF。 |
| S\_MATCHED | 兩個文件相同。 |
| S\_MATCHED\_IGNORED | 除了被忽略的地方外，兩個文件是相同的。 |

## 支援版本

支援 EmEditor Professional v17.7 或之後的版本。
