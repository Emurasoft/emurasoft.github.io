# Editor\_SetSelTypeEx

設定選區狀態的類型。您能直接用該內嵌函式或明確地傳送
the [EE\_SET\_SEL\_TYPE message](../message/ee_set_sel_type).

```cpp
void Editor_SetSelTypeEx( HWND hwnd, BOOL bNeedAlways, UINT nSelType );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`bNeedAlways`

如果該參數是 TRUE，您能設定選區狀態的類型即使沒有選取任何文字。如果該參數是 FALSE，SEL\_TYPE\_NONE 將會取消對選擇部分的選取。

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

以下範例會以行選取的方式選取目前的行。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_VIEW, &pt );
	Editor_SetSelTypeEx( hwndView, TRUE, SEL_TYPE_LINE | SEL_TYPE_KEYBOARD );
	pt.y++;
	Editor_SetCaretPosEx( hwndView, POS_VIEW, &pt, TRUE );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor 5.00 或之後的版本。
