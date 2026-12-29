# Editor\_ExecPlugin

執行一個指定的外掛程式。您能直接用該內嵌函式或明確地傳送 [EE\_EXEC\_PLUGIN](../message/ee_exec_plugin) 訊息。

```cpp
HRESULT Editor_ExecPlugin( HWND hwnd, LPCWSTR pszName, LONG nFlags, WPARAM wParam, LPARAM lParam, LONG_PTR* pnResult );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pszName`

指定外掛程式檔案名。

`nFlags`

指定一個下列值的組合。PLUGIN\_FLAG\_EXEC\_COMMAND，PLUGIN\_FLAG\_USER\_MSG，和 PLUGIN\_FLAG\_QUERY\_STATUS 互斥，只能指定其中一個。

| 值 | 含義 |
| --- | --- |
| PLUGIN\_FLAG\_EXEC\_COMMAND | 如同選擇外掛程式命令一樣執行外掛程式。如果指定該值，那麼忽略 wParam 和 lParam 參數。 |
| PLUGIN\_FLAG\_USER\_MSG | 用 wParam 和 lParam 參數傳送訊息至外掛程式。 |
| PLUGIN\_FLAG\_QUERY\_STATUS | 檢索外掛程式狀態。如果指定該值，那麼忽略 wParam 和 lParam 參數。 |
| PLUGIN\_FLAG\_ABSOLUTE\_PATH | pszName 包含檔案的完整路徑。如果不指定這個旗標，外掛程式一定要在預設外掛程式資料夾中，即 EmEditor 安裝資料夾中的 PlugIns 子資料夾中。 |

`wParam`

指定第一個送至外掛程式的參數。參數的含義取決於外掛程式。

`lParam`

指定第二個送至外掛程式的參數。參數的含義取決於外掛程式。

`pnResult`

指標指向接收結果的變數。此參數可以是 NULL。如果指定的是 PLUGIN\_FLAG\_EXEC\_COMMAND，結果為 0。如果指定 PLUGIN\_FLAG\_USER\_MSG，結果的含義取決於外掛程式。如果指定 PLUGIN\_FLAG\_QUERY\_STATUS，結果則會是下列值的組合。

| 值 | 含義 |
| --- | --- |
| STATUS\_ENABLED | 外掛程式已啟用。 |
| STATUS\_LATCHED | 外掛程式已勾選。 |

## 返回值

如果找到外掛程式，返回值為 S\_OK。使用 PLUGIN\_FLAG\_EXEC\_COMMAND 時，即使外掛程式的命令已停用而沒有執行任何動作，返回值也是如此。如果外掛程式沒有載入到 EmEditor 中，返回值為 E\_CANNOT\_FIND\_PLUGIN。如果指定 PLUGIN\_FLAG\_USER\_MSG 而外掛程式沒有匯出 PlugInProc 函式，返回值為 E\_NOTIMPL。

## 範例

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

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor Professional Version 15.5 或之後的版本。
