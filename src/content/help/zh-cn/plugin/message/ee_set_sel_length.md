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

指定选区的长度（以字符为单位）。CR+LF 计为两个字符。新选区从当前选区的开头开始；如果没有选择任何内容，则从光标位置开始。如果此参数为 0，则取消选择，光标会移动到选区的开头。光标停留在新选区的开头，但在快速查看模式下会移动到末尾。

## 返回值

不使用返回值。
