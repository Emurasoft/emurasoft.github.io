# Editor\_GetModified

检索文本的修改状态。你能直接用该内联函数或明确地发送 [EE\_GET\_MODIFIED](../message/ee_get_modified) 消息。

```cpp
BOOL Editor_GetModified( HWND hwnd );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

## 返回值

如果文本被修改，返回值是 TRUE。如果文本没有被修改，返回值是 FALSE。

## 示例

如果文档已修改且有文件名，下面的示例会保存该文档。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	if( !Editor_GetModified( hwndView ) )  return;
	if( Editor_Info( hwndView, EI_GET_UNTITLED, 0 ) )  return;
	Editor_Info( hwndView, EI_SAVE_DOC, 0 );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。
