# EE\_FILTER

用指定字串和設定篩選文件。您能明確地傳送這條訊息或用 [Editor\_Filter](../macro/editor_filter) 內嵌函式。

```cpp
EE_FILTER
wParam = (WPARAM) (FILTER_INFO_EX*) pFilterInfo;
lParam = 0;
```

## 參數

`pFilterInfo`

指標指向 [FILTER\_INFO\_EX](../structure/filter_info_ex) 結構。

## 返回值

返回值是與篩選相符合的行數。如果沒有剩下任何篩選，例如指定字串是一個空字串，且 FLAG\_FIND\_BOOKMARKED\_ONLY、FLAG\_FIND\_UNBOOKMARKED\_ONLY、FLAG\_FIND\_MATCH\_NL 和 FLAG\_FIND\_WHOLE\_STRING 都沒有被指定，那麼返回值是 -1。如果發生錯誤，例如規則運算式的語法錯誤，返回值也是 -1。如果指定的是 FLAG\_FIND\_CONTINUE，那返回值是 0。

## 支援版本

支援 EmEditor 14.7 或之後的版本。
