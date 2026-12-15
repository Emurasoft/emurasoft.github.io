# EE\_SET\_SEL\_LENGTH

变更选区的字符长度。你能明确地发送该消息或用
[Editor\_SetSelLength](../macro/editor_setsellength)
内联函数。

```cpp
EE_SET_SEL_LENGTH
wParam = (WPARAM) (UINT_PTR) nLen;
lParam = 0;
```

## 参数

`nLen`

指定选区的字符长度。

## 返回值

不使用返回值。
