# Editor\_ExecCommand

執行一個指定的命令。您能直接用該內嵌函式或明確地傳送 [EE\_EXEC\_COMMAND](../message/ee_exec_command)
訊息。

```cpp
BOOL Editor_ExecCommand( HWND hwnd, UINT nCmdID );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nCmdID`

要執行的命令的識別符。請檢視 [命令 ID](../cmdid/index)。

## 返回值

不使用返回值。

## 範例

以下範例會重複目前的行，並將複製的行轉換為大寫。如需 ID 的清單，請參閱[命令 ID](../cmdid/index)。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_ExecCommand( hwndView, EEID_DUPLICATE_LINE );
	Editor_ExecCommand( hwndView, EEID_DOWN );
	Editor_ExecCommand( hwndView, EEID_SELECT_LINE );
	Editor_ExecCommand( hwndView, EEID_MAKE_UPPER );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
