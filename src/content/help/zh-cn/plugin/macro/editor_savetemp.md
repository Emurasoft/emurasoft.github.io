# Editor\_SaveTemp

如果临时文本已修改，则将其保存。你能直接用该内联函数或明确地发送 [EE\_EDIT\_TEMP](../message/ee_edit_temp)
消息。

```cpp
UINT Editor_SaveTemp( HWND hwnd, UINT nEditID );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`nEditID`

指定你想要保存的临时文本的 ID。ID 不能为 0。如果为 0，EmEditor 会改用窗口中的第一个普通文档。

## 返回值

如果找到临时文本，返回值是该临时文本的 ID (`nEditID`)。否则，返回值是零。

## 示例

下面的示例在新标签页中打开文本，并在再次运行插件时将其保存。如果文本已修改，EmEditor 会发送带有该文本的 `EVENT_TEMP_SAVING`。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	if( m_nTempID != 0 && Editor_SaveTemp( hwndView, m_nTempID ) != 0 )  return;
	m_nTempID = Editor_EditTemp( hwndView, L"Hello", L"My Note", L"", L"Text", CODEPAGE_UTF8 );
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( nEvent & EVENT_TEMP_SAVING ){
		TEMP_INFO* pInfo = (TEMP_INFO*)lParam;
		if( pInfo->nID == m_nTempID && !( pInfo->nFlags & TEMP_INFO_QUIT ) && pInfo->pszTempText != NULL ){
			MessageBoxW( hwndView, pInfo->pszTempText, L"My Plug-in", MB_OK );
		}
	}
}
```

将以下行添加到类中：

```cpp
UINT m_nTempID = 0;
```

ID 只属于一个窗口，因此它是类的成员，而不是静态变量。

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor 9.00 或之后的版本。
