# Editor\_SetSelLength

变更选区的字符长度。你能直接用该内联函数或明确地发送
[EE\_SET\_SEL\_LENGTH](../message/ee_set_sel_length)
消息。

```cpp
void Editor_SetSelLength( HWND hwnd, UINT_PTR nLen );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`nLen`

指定所选内容的字符长度。

## 返回值

不使用返回值。
