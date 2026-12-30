# EE\_SET\_SEL\_LENGTH

變更選取範圍的字元長度。您能明確地傳送該訊息或用
[Editor\_SetSelLength](../macro/editor_setsellength)
內嵌函式。

```cpp
EE_SET_SEL_LENGTH
wParam = (WPARAM) (UINT_PTR) nLen;
lParam = 0;
```

## 參數

`nLen`

以字元為單位指定選取範圍的長度。CR+LF 計為兩個字元。新的選取範圍從目前選取範圍的開頭開始；如果沒有選取任何內容，則從游標位置開始。如果此參數為 0，會取消選取，游標會移動到選取範圍的開頭。游標會停留在新的選取範圍的開頭，但在快速檢視模式中會移動到結尾。

## 返回值

不使用返回值。
