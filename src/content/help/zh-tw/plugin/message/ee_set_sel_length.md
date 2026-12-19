# EE\_SET\_SEL\_LENGTH

變更選區的字元長度。您能明確地傳送該訊息或用
[Editor\_SetSelLength](../macro/editor_setsellength)
內嵌函式。

```cpp
EE_SET_SEL_LENGTH
wParam = (WPARAM) (UINT_PTR) nLen;
lParam = 0;
```

## 參數

`nLen`

指定選區的字元長度。

## 返回值

不使用返回值。
