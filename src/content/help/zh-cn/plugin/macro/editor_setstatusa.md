# Editor\_SetStatusA

在状态栏上显示一条 ANSI 消息。你能直接用该内联函数或明确地发送 [EE\_SET\_STATUSA](../message/ee_set_statusa) 消息。

如果状态栏已隐藏，则不执行任何操作。

```cpp
void Editor_SetStatusA( HWND hwnd, LPCSTR szStatus );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`szStatus`

指定要显示在状态栏上的消息文本。

## 返回值

不使用返回值。
