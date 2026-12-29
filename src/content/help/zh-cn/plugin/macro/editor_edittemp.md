# Editor\_EditTemp

把临时文本作为一个新文档打开。你能直接用该内联函数或明确地发送 [EE\_EDIT\_TEMP](../message/ee_edit_temp)
消息。

```cpp
UINT Editor_EditTemp( HWND hwnd, LPCWSTR pszTempText, LPCWSTR pszTitle, LPCWSTR pszIconPath, LPCWSTR pszConfig, UINT nEncoding, const POINT_PTR* pptInitialCaret = NULL, UINT nFlags = 0 );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pszTempText`

指定你想要作为一个新文档打开的内存上的临时文本。不能指定 NULL。要打开空文档，请指定空字符串 (`L""`)。

`pszTitle`

指定新文档的标题。不能指定 NULL。

`pszIconPath`

指定你想要用作新文档的图标的路径和文件名称。如果没有图标，请指定空字符串 (`L""`)。不能指定 NULL。

`pszConfig`

指定新文档应使用的配置名称。如果为 NULL 或该配置不存在，则使用新文件的配置。

`nEncoding`

指定文件的编码。编码常数列在 ["EmEditor 宏参考：编码常数"](../../macro/const/const_encoding) 中。如果为 0，则使用新文件的编码。

`pptInitialCaret`

指定初始光标位置。

`nFlags`

指定以下值之一。

| 值 | 含义 |
| --- | --- |
| TEMP\_INFO\_OPEN | 打开一个临时文本。 |
| TEMP\_INFO\_NO\_ID | 打开一个临时文本，不设置 ID。使用此标志打开的文档可以在用户选择 **“文件”** 菜单中的 **“另存为”** 时保存到文件中。标题和图标会被忽略。支持 Version 25.4.3 或之后的版本。 |

## 返回值

返回值是新文档的 ID。如果失败或指定了 TEMP\_INFO\_NO\_ID，返回值是 0。

## 示例

下面的示例在新标签页中打开插件的文本。用户保存该文档时，EmEditor 不会写入文件，而是通过 `EVENT_TEMP_SAVING` 将文本发送给插件。

```cpp
static std::wstring s_strNote = L"Type a note here, and save it.";

void CMyFrame::OnCommand( HWND hwndView )
{
	// 如果文档仍处于打开状态，则显示该文档。
	if( m_nTempID != 0 && Editor_ActivateTemp( hwndView, m_nTempID ) != 0 )  return;
	m_nTempID = Editor_EditTemp( hwndView, s_strNote.c_str(), L"My Note", L"", L"Text", CODEPAGE_UTF8 );
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( nEvent & EVENT_TEMP_SAVING ){
		TEMP_INFO* pInfo = (TEMP_INFO*)lParam;
		if( pInfo->nID == m_nTempID && !( pInfo->nFlags & TEMP_INFO_QUIT ) && pInfo->pszTempText != NULL ){
			s_strNote = pInfo->pszTempText;
			Editor_SetStatusW( hwndView, L"The note was saved." );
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
