# 執行命令和巨集 (教學)

外掛程式可以執行 EmEditor 的所有命令和所有巨集。 {{win}}

## 執行命令

以下範例會重複目前的行，並將複製的行轉換為大寫。如需 ID 的清單，請參閱[命令 ID 清單](../cmdid/list)。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_ExecCommand( hwndView, EEID_DUPLICATE_LINE );   // the cursor moves to the copy
	Editor_ExecCommand( hwndView, EEID_SELECT_LOGICAL_LINE );
	Editor_ExecCommand( hwndView, EEID_MAKE_UPPER );
}
```

所有命令的名稱都以 `EEID_` 開頭，並在 `plugin.h` 中定義。

## 檢查命令是否可用

如果 **段落標記** 已關閉，以下範例會將其開啟。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	BOOL bChecked = FALSE;
	const BOOL bEnabled = Editor_QueryStatus( hwndView, EEID_VIEW_MARKS, &bChecked );
	if( bEnabled && !bChecked ){
		Editor_ExecCommand( hwndView, EEID_VIEW_MARKS );
	}
}
```

## 執行巨集

如果巨集已經可以完成部分工作，外掛程式可以執行該巨集。

以下範例會執行 V8 巨集，排序文件中的行。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LPCWSTR pszMacro =
		L"document.selection.SelectAll();\r\n"
		L"const lines = document.selection.Text.split( /\\r\\n|\\r|\\n/ );\r\n"
		L"const last = lines[lines.length - 1] === \"\" ? lines.pop() : null;\r\n"   // 文字以換行字元結尾
		L"lines.sort();\r\n"
		L"if( last !== null )  lines.push( last );\r\n"
		L"document.selection.Text = lines.join( \"\\r\\n\" );\r\n";
	Editor_RunMacro( hwndView, RUN_TEXT | MACRO_SYNC_ONLY, MACRO_LANG_V8, NULL, pszMacro, NULL, NULL, NULL, NULL );
}
```

## 執行其他外掛程式

以下範例會執行字數統計外掛程式，如果找不到該外掛程式，則顯示訊息。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const HRESULT hr = Editor_ExecPlugin( hwndView, L"WordCount.dll", PLUGIN_FLAG_EXEC_COMMAND, 0, 0, NULL );
	if( hr == E_CANNOT_FIND_PLUGIN ){
		MessageBoxW( hwndView, L"The plug-in is not found.", L"My Plug-in", MB_OK );
	}
}
```

## 另請參閱

- [外掛程式還是巨集？](../plugin_or_macro)
- [Editor\_OutputProcess](../macro/editor_outputprocess)
- [與巨集和外掛程式交換資料 (教學)](messages)
- [執行其他程式 (教學)](external_program)
- [在一個外掛程式中提供多個命令 (教學)](several_commands)
