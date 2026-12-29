# Editor\_CloseTemp

关闭临时文本。你能直接用该内联函数或明确地发送 [EE\_EDIT\_TEMP](../message/ee_edit_temp)
消息。

```cpp
UINT Editor_CloseTemp( HWND hwnd, UINT nEditID );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`nEditID`

指定你想要关闭的临时文本 ID。

## 返回值

不使用返回值。

## 示例

下面的示例在新标签页中打开文本，并在再次运行插件时关闭该标签页。

```cpp
static UINT s_nTempID = 0;

void CMyFrame::OnCommand( HWND hwndView )
{
	if( s_nTempID == 0 ){
		s_nTempID = Editor_EditTemp( hwndView, L"Hello", L"My Note", L"", L"Text", CODEPAGE_UTF8 );
	}
	else {
		Editor_CloseTemp( hwndView, s_nTempID );
		s_nTempID = 0;
	}
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor 9.00 或之后的版本。
