# Editor\_SetStatusW

在狀態列上顯示一條 Unicode 訊息。您能直接用該內嵌函式或明確地傳送 [EE\_SET\_STATUSW](../message/ee_set_statusw) 訊息。

如果狀態列已隱藏，則不執行任何動作。

```cpp
void Editor_SetStatusW( HWND hwnd, LPCWSTR szStatus, UINT nFlags = 0 );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`szStatus`

指定要顯示在狀態列上的訊息文字。

`nFlags`

指定 STATUS\_FLAG\_NONE、STATUS\_FLAG\_MESSAGE、STATUS\_FLAG\_WARNING 和 STATUS\_FLAG\_ERROR 其中之一。您可以將它與 STATUS\_FLAG\_ERASE\_SHORTLY 組合。此參數僅可在 C++ 中使用。

| 值 | 含義 |
| --- | --- |
| STATUS\_FLAG\_NONE | 用正常顏色顯示訊息。支援 22.1.3 或之後的版本。 |
| STATUS\_FLAG\_MESSAGE | 用預設醒目提示顏色顯示訊息。支援 22.1.3 或之後的版本。 |
| STATUS\_FLAG\_WARNING | 用黃色背景顯示訊息。支援 22.1.3 或之後的版本。 |
| STATUS\_FLAG\_ERROR | 用紅色背景顯示訊息。支援 22.1.3 或之後的版本。 |
| STATUS\_FLAG\_ERASE\_SHORTLY | 顯示訊息約一秒鐘後將其清除。支援 22.1.3 或之後的版本。 |

## 返回值

不使用返回值。

## 範例

以下範例會在狀態列上顯示警告。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_SetStatusW( hwndView, L"The document has long lines.", STATUS_FLAG_WARNING );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
