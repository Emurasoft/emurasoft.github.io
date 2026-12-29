# Editor\_ShowTip

顯示或隱藏工具提示。您能直接用該內嵌函式或明確地傳送 [EE\_SHOW\_TIP](../message/ee_show_tip) 訊息。

```cpp
void Editor_ShowTip( HWND hwnd, TIP_INFO* pTipInfo );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pTipInfo`

指標指向 [TIP\_INFO](../structure/tip_info) 結構。

## 返回值

不使用返回值。

## 範例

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

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor 16.9 或之後的版本。
