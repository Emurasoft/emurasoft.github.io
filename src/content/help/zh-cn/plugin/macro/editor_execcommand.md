# Editor\_ExecCommand

执行一个指定的命令。你能直接用该内联函数或明确地发送 [EE\_EXEC\_COMMAND](../message/ee_exec_command)
消息。

```cpp
BOOL Editor_ExecCommand( HWND hwnd, UINT nCmdID );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`nCmdID`

要执行的命令的识别符。请查看 [命令 ID](../cmdid/index)。

## 返回值

不使用返回值。

## 示例

下面的示例复制当前行，并将副本转换为大写。有关 ID，请参阅[命令 ID](../cmdid/index)。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_ExecCommand( hwndView, EEID_DUPLICATE_LINE );
	Editor_ExecCommand( hwndView, EEID_DOWN );
	Editor_ExecCommand( hwndView, EEID_SELECT_LINE );
	Editor_ExecCommand( hwndView, EEID_MAKE_UPPER );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。
