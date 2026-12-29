# Editor\_GetAttr

在指定位置检索配置与属性。你能直接用该内联函数或明确地发送 [EE\_GET\_ATTR](../message/ee_get_attr)
消息。

```cpp
BOOL Editor_GetAttr( HWND hwnd, ATTR_INFO* pAI );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pAI`

指针指向 [ATTR\_INFO](../structure/attr_info) 结构。

## 返回值

如果成功，返回值是 TRUE；如果不成功，返回值是 FALSE。

## 示例

下面的示例显示光标是否位于注释中。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	ATTR_INFO ai = { 0 };
	ai.cbSize = sizeof( ai );
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &ai.ptLogical );
	ai.nFlags = AI_NEED_ALL;
	if( Editor_GetAttr( hwndView, &ai ) ){
		MessageBoxW( hwndView, ( ai.nAttr & ATTR_COMMENT ) ? L"This is a comment." : L"This is not a comment.", L"My Plug-in", MB_OK );
	}
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor 9.00 或之后的版本。
