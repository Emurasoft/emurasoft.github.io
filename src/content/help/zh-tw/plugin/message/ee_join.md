# EE\_JOIN

按指定索引鍵資料欄，用一個與 JOIN 操作類似的方法合併兩個 CSV 文件，並建立一個新文件。您可以明確地傳送該訊息或用 [Editor\_Join](../macro/editor_join) 內嵌函式。

```cpp
EE_JOIN
wParam = (WPARAM) (JOIN_INFO*) pJoinInfo;
lParam = 0;
```

## 參數

`pJoinInfo`

指標指向 [JOIN\_INFO](../structure/join_info) 結構。

## 返回值

返回值是新文件的行數。返回值為負數如果發生錯誤的話。如果發生錯誤，返回值是下列值之一:

| 值 | 含義 |
| --- | --- |
| E\_DOCUMENT\_1\_NOT\_FOUND | 無法找到第一個文件。 |
| E\_DOCUMENT\_2\_NOT\_FOUND | 無法找到第二個文件。 |
| E\_COLUMN\_1\_NOT\_FOUND | 無法找到第一欄。 |
| E\_COLUMN\_2\_NOT\_FOUND | 無法找到第二欄。 |
| E\_SELECT\_SYNTAX | 選擇的字串中有語法錯誤。 |
| E\_SELECT\_DOCUMENT\_NOT\_FOUND | 無法在選擇的字串中找到指定的文件。 |
| E\_SELECT\_COLUMN\_NOT\_FOUND | 無法在選擇的字串中找到指定欄。 |
| E\_DIFFERENT\_CSV\_MODE | 不同的 CSV 模式。 |
| E\_NOT\_MDI | 必須啟用 Tab。 |
| E\_FILTER\_NOT\_SUPPORTED | 其中一個文件已套用篩選。 |
| E\_INVALIDARG | 旗標的組合無效。 |
| E\_WRITE\_TEMP\_FILE | 臨時檔案寫入錯誤。 |
| E\_ABORT | 被使用者中止。 |
| E\_FAIL | 未指定的錯誤。 |

## 版本

支援 EmEditor 14.8 或之後的版本。
