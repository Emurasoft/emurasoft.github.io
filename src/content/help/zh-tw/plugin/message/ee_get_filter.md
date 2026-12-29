# EE\_GET\_FILTER

檢索目前的文件的篩選字串及設定。您能明確地傳送該訊息或用 [Editor\_GetFilter](../macro/editor_getfilter) 內嵌函式。

```cpp
EE_GET_FILTER
wParam = (WPARAM) (FILTER_INFO_EX*) pFilterInfo;
lParam = (LPARAM)(int)iFilter;
```

## 參數

`pFilterInfo`

指標指向 [FILTER\_INFO\_EX](../structure/filter_info_ex) 結構。`cbSize` 成員必須設定為 `sizeof(FILTER_INFO_EX)`。

`iFilter`

指定您要檢索的字串及其設定的篩選器的索引，或指定 -1 來獲取篩選器的數目。

## 返回值

如果 iFilter 是 0 或更大的數字並且訊息成功，返回值為 TRUE。如果 iFilter 是 -1，返回值是篩選器的數目。這個數目包括未套用的篩選器，例如在中止篩選後，字串仍留在篩選工具列中的篩選器。如果 `cbSize` 成員無效，或尚未建立篩選工具列，返回值為 0。

## 版本

支援 EmEditor Professional Version 16.0 或之後的版本。
