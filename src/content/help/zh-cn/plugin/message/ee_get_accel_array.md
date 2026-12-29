# EE\_GET\_ACCEL\_ARRAY

检索快捷键的数组。你能明确地发送该消息或用 [Editor\_GetAccelArray](../macro/editor_getaccelarray) 内联函数。

```cpp
EE_GET_ACCEL_ARRAY
wParam = (UINT) nBufSize;
lParam = (ACCEL*) pAccel;
```

## 参数

`nBufSize`

以 ACCEL 的个数指定接收快捷键数组的缓冲区的大小。如果小于所需的大小，则不会复制任何内容。如果为 0，`pAccel` 可以为 NULL。

`pAccel`

指定指向接收 ACCEL 结构数组的缓冲区的指针。

## 返回值

返回值是接收快捷键数组所需的缓冲区大小（以 ACCEL 的个数为单位）。

## 支持版本

支持 EmEditor 7.00 或之后的版本。
