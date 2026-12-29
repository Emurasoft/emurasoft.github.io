# Editor\_KeyboardProp

显示指定命令 ID 和配置的键盘属性。你能直接用该内联函数或明确地发送 [EE\_KEYBOARD\_PROP](../message/ee_keyboard_prop) 消息。

```cpp
BOOL Editor_KeyboardProp( HWND hwnd, UINT nCmdID, LPCWSTR pszConfigName );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`nCmdID`

指定在键盘属性中最初选中的命令的 ID。

`pszConfigName`

指定 EmEditor 显示键盘属性的配置。如果为 NULL，则显示所有配置的键盘设置。

## 返回值

如果用户在键盘属性上选择“确定”，返回值是 TRUE。如果用户选择“取消”，返回值是 FALSE。

## 示例

下面的示例显示配置的键盘设置，并选中 **保存** 命令。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szConfig[MAX_CONFIG_NAME] = { 0 };
	Editor_GetConfigW( hwndView, szConfig );
	Editor_KeyboardProp( hwndView, EEID_FILE_SAVE, szConfig );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor Professional 7.00 或之后的版本。
