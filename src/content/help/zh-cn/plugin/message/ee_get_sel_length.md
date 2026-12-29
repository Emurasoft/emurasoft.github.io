# EE\_GET\_SEL\_LENGTH

检索所选文本的长度。你可以显式发送此消息，或使用 [Editor\_GetSelLength](../macro/editor_getsellength) 内联函数。

```cpp
EE_GET_SEL_LENGTH
wParam = (WPARAM) (size_t) nMaxLen;
lParam = (LPARAM) 0;
```

## 参数

`nMaxLen`

指定最大长度。如果长度超过此值，则返回此值。如果此参数为 0，则不限制长度。存在多个选区时，返回值可能大于此值。在快速查看模式下，如果所选字符超过 67,108,864 个，则返回此值，因此如果此参数为 0，返回值为 0。

## 返回值

返回值为所选文本的长度。

## 版本

支持 EmEditor Professional 26.1 或更新版本。
