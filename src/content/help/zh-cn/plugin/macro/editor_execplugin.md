# Editor\_ExecPlugin

执行一个指定的插件。你能直接用该内联函数或明确地发送 [EE\_EXEC\_PLUGIN](../message/ee_exec_plugin) 消息。

```cpp
HRESULT Editor_ExecPlugin( HWND hwnd, LPCWSTR pszName, LONG nFlags, WPARAM wParam, LPARAM lParam, LONG_PTR* pnResult );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pszName`

指定插件文件名。

`nFlags`

指定一个下列值的组合。PLUGIN\_FLAG\_EXEC\_COMMAND，PLUGIN\_FLAG\_USER\_MSG，和 PLUGIN\_FLAG\_QUERY\_STATUS 必须互斥地指定。

| 值 | 含义 |
| --- | --- |
| PLUGIN\_FLAG\_EXEC\_COMMAND | 如同选择插件命令一样运行插件。如果指定该值，那么忽略 wParam 和 lParam 参数。 |
| PLUGIN\_FLAG\_USER\_MSG | 用 wParam 和 lParam 参数发送消息至插件。 |
| PLUGIN\_FLAG\_QUERY\_STATUS | 检索插件状态。如果指定该值，那么忽略 wParam 和 lParam 参数。 |
| PLUGIN\_FLAG\_ABSOLUTE\_PATH | pszName 包含文件的完整路径。如果不指定这个标志，插件一定要在默认插件文件夹中，即 EmEditor 安装文件夹中的 PlugIns 子文件夹中。 |

`wParam`

指定第一个送至插件的参数。参数的含义取决于插件。

`lParam`

指定第二个送至插件的参数。参数的含义取决于插件。

`pnResult`

指针指向接收结果的变量。此参数可以是 NULL。如果指定的是 PLUGIN\_FLAG\_EXEC\_COMMAND，结果为 0。如果指定 PLUGIN\_FLAG\_USER\_MSG，结果的含义取决于插件。如果指定 PLUGIN\_FLAG\_QUERY\_STATUS，结果则会是下列值的组合。

| 值 | 含义 |
| --- | --- |
| STATUS\_ENABLED | 插件已启用。 |
| STATUS\_LATCHED | 插件处于选中状态。 |

## 返回值

如果找到了插件，返回值是 S\_OK。指定 PLUGIN\_FLAG\_EXEC\_COMMAND 时，即使插件的命令已禁用而没有执行任何操作，返回值也是 S\_OK。如果插件未载入 EmEditor，返回值是 E\_CANNOT\_FIND\_PLUGIN。如果指定了 PLUGIN\_FLAG\_USER\_MSG 而插件没有导出 PlugInProc 函数，返回值是 E\_NOTIMPL。

## 示例

下面的示例运行字数统计插件，如果找不到该插件，则显示消息。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const HRESULT hr = Editor_ExecPlugin( hwndView, L"WordCount.dll", PLUGIN_FLAG_EXEC_COMMAND, 0, 0, NULL );
	if( hr == E_CANNOT_FIND_PLUGIN ){
		MessageBoxW( hwndView, L"The plug-in is not found.", L"My Plug-in", MB_OK );
	}
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor Professional Version 15.5 或之后的版本。
