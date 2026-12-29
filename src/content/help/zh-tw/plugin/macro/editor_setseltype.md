# Editor\_SetSelType

設定選區狀態的類型。您能直接用該內嵌函式或明確地傳送
the [EE\_SET\_SEL\_TYPE message](../message/ee_set_sel_type).

```cpp
void Editor_SetSelType( HWND hwnd, UINT nSelType );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nSelType`

您能從如下值中指定一個組合。然而，SEL\_TYPE\_NONE，SEL\_TYPE\_CHAR，SEL\_TYPE\_LINE，SEL\_TYPE\_BOX 不能相互組合。其中每個值都可以與 SEL\_TYPE\_KEYBOARD 或 SEL\_TYPE\_KEEP 組合使用。

| 值 | 含義 |
| --- | --- |
| SEL\_TYPE\_NONE | 沒有選擇。 |
| SEL\_TYPE\_CHAR | 流選取模式。 |
| SEL\_TYPE\_LINE | 行選取模式。 |
| SEL\_TYPE\_BOX | 垂直選取模式。 |
| SEL\_TYPE\_KEYBOARD | 指定鍵盤選取模式。這個值能與另一個值進行組合。 |
| SEL\_TYPE\_KEEP | 方向鍵在不帶選取的情況下移動游標時保持選取，就像再次選擇「選取字元」或「選擇行」時一樣。這個值只有在啟用多重選取時才有效，如果同時指定了 SEL\_TYPE\_KEYBOARD，則會被忽略。 |

## 返回值

不使用。

## 範例

以下範例會從游標位置開始垂直選取，並將選取範圍向下擴展 2 行，向右擴展 3 個字元。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_VIEW, &pt );
	Editor_SetSelType( hwndView, SEL_TYPE_BOX );
	pt.x += 3;
	pt.y += 2;
	Editor_SetCaretPosEx( hwndView, POS_VIEW, &pt, TRUE );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor Professional 3.00 或之後的版本。
