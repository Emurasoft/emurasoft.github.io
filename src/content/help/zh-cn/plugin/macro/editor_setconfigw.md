# Editor\_SetConfigW

变更为一个用 Unicode 字符串指定的配置。你能直接用该内联函数或明确地发送 [EE\_SET\_CONFIGW](../message/ee_set_configw) 消息。

```cpp
BOOL Editor_SetConfigW( HWND hwnd, LPWSTR szConfigName );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`szConfigName`

用 Unicode 字符串指定一个配置。

## 返回值

如果指定的配置存在并被选择，返回值是 TRUE。否则，返回值是 FALSE。

## 示例

下面的示例将文档的配置更改为 HTML。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szConfig[MAX_CONFIG_NAME] = L"HTML";
	if( !Editor_SetConfigW( hwndView, szConfig ) ){
		MessageBoxW( hwndView, L"The configuration is not found.", L"My Plug-in", MB_OK );
	}
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor Professional 3.00 或之后的版本。
