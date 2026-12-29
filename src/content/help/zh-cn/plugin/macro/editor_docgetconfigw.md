# Editor\_DocGetConfigW

为指定的文档检索所选的配置名称并把它作为一个 Unicode 字符串。你能直接用该内联函数或明确地发送 [EE\_GET\_CONFIGW](../message/ee_get_configw) 消息。

```cpp
void Editor_DocGetConfigW( HWND hwnd, int iDoc, LPWSTR szConfigName );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`iDoc`

指定目标文档的标签页的索引（从零开始）。如果该标签页的拆分窗口中有两个文档，则以活动文档为目标。如果指定值为 -1，当前活动文档会被设为目标文档。

`szConfigName`

指定会接收配置名称的一个缓冲区。缓冲区大小必须至少是 MAX\_CONFIG\_NAME 个 WCHAR。

## 返回值

不使用返回值。

## 示例

下面的示例显示所有标签页的文档的配置。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str;
	const int nDocs = (int)Editor_Info( hwndView, EI_GET_DOC_COUNT, FLAG_TAB_INDEX );
	for( int i = 0; i < nDocs; i++ ){
		WCHAR szConfig[MAX_CONFIG_NAME] = { 0 };
		Editor_DocGetConfigW( hwndView, i, szConfig );
		str += szConfig;
		str += L"\n";
	}
	MessageBoxW( hwndView, str.c_str(), L"My Plug-in", MB_OK );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor 5.00 或之后的版本。
