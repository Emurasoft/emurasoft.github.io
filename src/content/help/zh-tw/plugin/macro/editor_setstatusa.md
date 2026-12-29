# Editor\_SetStatusA

在狀態列上顯示一條 ANSI 訊息。您能直接用該內嵌函式或明確地傳送 [EE\_SET\_STATUSA](../message/ee_set_statusa) 訊息。

如果狀態列已隱藏，則不執行任何動作。

```cpp
void Editor_SetStatusA( HWND hwnd, LPCSTR szStatus );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`szStatus`

指定要顯示在狀態列上的訊息文字。

## 返回值

不使用返回值。
