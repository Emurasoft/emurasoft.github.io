# EE\_EXTRACT\_FREQUENT

將常用字串抽出到新文件中。您可以明確地發送該消息或用 [Editor\_ExtractFrequent](../macro/editor_extractfrequent) 內嵌函式。

```cpp
EE_EXTRACT_FREQUENT
wParam = (WPARAM) (EXTRACT_FREQUENT_INFO*) pInfo;
lParam = 0;
```

## 參數

`pInfo`

指標指向 [EXTRACT\_FREQUENT\_INFO 結構](../structure/extract_frequent_info)。

## 返回值

如果發生錯誤，則返回值為負。

## 版本

支援 EmEditor Professional Version 21.9 或之後的版本。
