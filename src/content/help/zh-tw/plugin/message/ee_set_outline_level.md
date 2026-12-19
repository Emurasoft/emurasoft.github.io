# EE\_SET\_OUTLINE\_LEVEL

為指定的邏輯行設定大綱級別。您能明確地傳送該訊息或用 [Editor\_SetOutlineLevel](../macro/editor_setoutlinelevel) 內嵌函式。

```cpp
EE_SET_OUTLINE_LEVEL
wParam = (WPARAM) (INT_PTR) nLogicalLine;
lParam = (LPARAM) (int) nLevel;
```

## 參數

`nLogicalLine`

指定邏輯行。

`nLevel`

指定一個大綱級別。最大級別為 63。如果指定更大的值，則使用 63。

## 返回值

返回值是舊的指定邏輯行的大綱級別。如果發生錯誤，返回值是 -1。如果文件非常大 (EI\_IS\_LARGE\_DOC 返回 TRUE)，也會發生錯誤。

## 支援版本

支援 EmEditor 6.00 或之後的版本。
