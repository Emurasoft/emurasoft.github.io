# 顯示訊息和結果 (教學)

訊息方塊會中斷使用者的工作。大多數訊息都有更合適的顯示位置。 {{win}}

## 狀態列

以下範例會在狀態列上顯示警告。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_SetStatusW( hwndView, L"The document has long lines.", STATUS_FLAG_WARNING );
}
```

## 輸出列

如果結果有多行，請使用輸出列。

以下範例會將一行寫入輸出列，並開啟輸出列。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[80];
	swprintf_s( sz, L"Lines: %Iu\r\n", Editor_GetLines( hwndView, POS_LOGICAL_W ) );
	Editor_OutputString( hwndView, sz, FLAG_OPEN_OUTPUT );
}
```

如果輸出列中的某一行採用 `C:\folder\file.txt(12): text` 的格式，使用者按兩下該行，就可以跳至檔案中的該行。

## 工具提示

以下範例會在游標處顯示工具提示。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	TIP_INFO ti = { 0 };
	ti.cbSize = sizeof( ti );
	ti.pszTip = L"This is a tooltip.";
	ti.nFlags = SHOW_TIP_CURRENT_CARET;
	Editor_ShowTip( hwndView, &ti );
}
```

## 新文件

如果結果很長，請將結果開啟為新文件。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const std::wstring strResult = L"Name,Count\nApple,3\n";
	Editor_EditTemp( hwndView, strResult.c_str(), L"Result", L"", L"Text", CODEPAGE_UTF8, NULL, TEMP_INFO_NO_ID );
}
```

## 另請參閱

- [Editor\_OutputProcess](../macro/editor_outputprocess)
- [Editor\_EditTemp](../macro/editor_edittemp)
- [自訂列 (教學)](custom_bar)
- [執行其他程式 (教學)](external_program)
- [剪貼簿和剪貼簿歷史記錄 (教學)](clipboard)
