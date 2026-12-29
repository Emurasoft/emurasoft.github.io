# Editor\_Help

顯示說明中的指定頁面。您能直接用該內嵌函式或明確地傳送 [EE\_HELP](../message/ee_help)
訊息。

```cpp
void Editor_Help( HWND hwnd, LPCWSTR szPageURL );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`szPageURL`

指定要顯示的說明頁面的 URL。

## 返回值

不使用返回值。

## 範例

以下範例會以 EmEditor 開啟說明時所用的設定開啟網頁。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_Help( hwndView, L"https://www.emeditor.com/" );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor 7.00 或之後的版本。
