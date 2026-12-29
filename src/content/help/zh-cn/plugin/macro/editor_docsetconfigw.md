# Editor\_DocSetConfigW

把指定文档变更为一个用 Unicode 字符串指定的配置。你能直接用该内联函数或明确地发送 [EE\_SET\_CONFIGW](../message/ee_set_configw) 消息。

```cpp
BOOL Editor_DocSetConfigW( HWND hwnd, int iDoc, LPWSTR szConfigName );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`iDoc`

指定目标文档的标签页的索引（从零开始）。如果该标签页的拆分窗口中有两个文档，则以活动文档为目标。如果指定值为 -1，当前活动文档会被设为目标文档。

`szConfigName`

用 Unicode 字符串指定一个配置。

## 返回值

如果指定的配置存在并被选择，返回值是 TRUE。否则，返回值是 FALSE。

## 示例

下面的示例将所有标签页的文档的配置更改为 Text。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szConfig[MAX_CONFIG_NAME] = L"Text";
	const int nDocs = (int)Editor_Info( hwndView, EI_GET_DOC_COUNT, FLAG_TAB_INDEX );
	for( int i = 0; i < nDocs; i++ ){
		Editor_DocSetConfigW( hwndView, i, szConfig );
	}
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor 5.00 或之后的版本。
