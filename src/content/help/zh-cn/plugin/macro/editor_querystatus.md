# Editor\_QueryStatus

查询命令的状态，即命令是否可用，以及命令是否处于选中状态。你能直接用该内联函数或明确地发送 [EE\_QUERY\_STATUS](../message/ee_query_status) 消息。

```cpp
BOOL Editor_QueryStatus( HWND hwnd, UINT nCmdID, BOOL* pbChecked );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`nCmdID`

状态被查询的命令的标识符。请参考
[命令 ID](../cmdid/index)。

`pbChecked`

指针指向一个接收勾选状态的变量（TRUE 表示所选命令已被选中，FALSE 则表示所选命令没有被勾选）。此参数不能为 NULL。如果为 NULL，返回值是零。

## 返回值

如果命令被启用，返回值就不是零。如果命令没有被启用，返回值是零。

## 示例

如果 **段落标记** 已关闭，下面的示例会将其打开。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	BOOL bChecked = FALSE;
	const BOOL bEnabled = Editor_QueryStatus( hwndView, EEID_VIEW_MARKS, &bChecked );
	if( bEnabled && !bChecked ){
		Editor_ExecCommand( hwndView, EEID_VIEW_MARKS );
	}
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。
