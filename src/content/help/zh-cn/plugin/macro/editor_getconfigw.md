# Editor\_GetConfigW

将所选配置名称检索为 Unicode 字符串。你能直接用该内联函数或明确地发送 [EE\_GET\_CONFIGW](../message/ee_get_configw) 消息。

要读取配置的属性（例如 Tab 间距），请参阅[EmEditor 的设置 (教程)](../tutorial/editor_settings)。

```cpp
void Editor_GetConfigW( HWND hwnd, LPWSTR szConfigName );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`szConfigName`

指定会接收配置名称的一个缓冲区。缓冲区大小必须至少是 MAX\_CONFIG\_NAME 所标示的单词数。

## 返回值

不使用返回值。

## 示例

下面的示例显示文档的配置名称。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szConfig[MAX_CONFIG_NAME] = { 0 };
	Editor_GetConfigW( hwndView, szConfig );
	MessageBoxW( hwndView, szConfig, L"My Plug-in", MB_OK );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。
