# Editor\_SetScrollPos

指定捲軸位置。您能直接用該內嵌函式或明確地傳送 [EE\_SET\_SCROLL\_POS](../message/ee_set_scroll_pos) 訊息。

```cpp
void Editor_SetScrollPos( HWND hwnd, POINT_PTR* pptPos );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pptPos`

指標指向一個指定捲軸位置的 [POINT\_PTR 結構](../structure/point_ptr)。游標位置將不會被改變。`y` 是向下捲動的顯示行數，`x` 是向右捲動的欄數。兩者都從 0 開始。如果有標題行固定在頂端，請將標題行的行數加到 `y`，以取得會捲動的第一個顯示行。如果其中一個值為負數，則不執行任何動作。超出結尾的位置會被限制在有效範圍內。

## 返回值

不使用返回值。

## 範例

以下範例會捲動到文件的開頭。游標不一定要留在視窗內。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt = { 0, 0 };
	Editor_SetScrollPos( hwndView, &pt );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor Professional 3.00 或之後的版本。
