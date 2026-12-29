# EE\_LINE\_INDEX

檢索在 EmEditor 中一個指定行的第一個字元的字元索引。字元索引是從文字的開頭算起的索引，從零開始。您能明確地傳送該訊息或用 [Editor\_LineIndex](../macro/editor_lineindex) 內嵌函式。

```cpp
EE_LINE_INDEX
wParam = (WPARAM) (BOOL) bLogical;
lParam = (LPARAM) (UINT_PTR) yLine;
```

## 參數

`bLogical`

如果行號是按邏輯座標標示，指定 TRUE。如果行號是按顯示座標標示，指定 FALSE。

`yLine`

指定從零開始的行號。-1 代表目前行 (游標所在行) 的行號。

## 返回值

返回值是在 `yLine` 參數中指定的行的字元索引。
