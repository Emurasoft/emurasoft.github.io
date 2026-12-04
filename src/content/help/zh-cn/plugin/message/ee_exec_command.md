# EE\_EXEC\_COMMAND

执行一个指定的命令。你能明确地发送该消息或用 [Editor\_ExecCommand](../macro/editor_execcommand) 内联函数。

```cpp
EE_EXEC_COMMAND
wParam = (WPARAM) (UINT) nCmdID;
lParam = 0;
```

## 参数

_nCmdID_

要执行的命令的识别符。请查看
[命令 ID](../cmdid/index)。

## 返回值

不使用返回值。
