# 文字中的位置 (教學)

位置以 `POINT_PTR` 表示，其中 `x` 是欄，`y` 是行，兩者都從 0 開始。在[巨集](../../macro/index)中則從 1 開始。 {{win}}

## 座標的種類

| 座標 | 常數 | 意義 |
| --- | --- | --- |
| 邏輯 | `POS_LOGICAL_W` | 文件中的行和字元，不受換行顯示影響。處理文字本身時，請使用此座標。 |
| 顯示 | `POS_VIEW` | 畫面上的行和欄。換行顯示的長行，每個部分都算作一行，而一個 Tab 會占用多個欄。 |
| 裝置 | | 視窗中的像素。 |

[`Editor_LogicalToView`](../macro/editor_logicaltoview)、[`Editor_ViewToLogical`](../macro/editor_viewtological)、[`Editor_ViewToDev`](../macro/editor_viewtodev) 和 [`Editor_DevToView`](../macro/editor_devtoview) 函式可以在不同的座標之間轉換。[`Editor_LogicalToSerial`](../macro/editor_logicaltoserial) 會傳回從文件開頭算起的字元數。

`x` 以 UTF-16 單位計算。表情符號和部分罕用字元占用兩個單位，因此請勿將游標放在這兩個單位之間。

## 讀取游標位置

以下範例會顯示游標的位置。外掛程式的位置從 0 開始，因此範例會加上 1。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	WCHAR sz[80];
	swprintf_s( sz, L"Line %Id, Column %Id", pt.y + 1, pt.x + 1 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

## 移動游標

以下範例會將游標移動到最後一行的行首。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	pt.x = 0;
	pt.y = Editor_GetLines( hwndView, POS_LOGICAL_W ) - 1;
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );
}
```

## 讀取選取範圍

以下範例會顯示選取範圍的第一行和最後一行。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR ptStart, ptEnd;
	Editor_GetSelStart( hwndView, POS_LOGICAL_W, &ptStart );
	Editor_GetSelEnd( hwndView, POS_LOGICAL_W, &ptEnd );
	if( ptEnd.x == 0 && ptEnd.y > ptStart.y )  ptEnd.y--;   // 選取範圍以上一行的換行字元結束
	WCHAR sz[80];
	swprintf_s( sz, L"The selection is from line %Id to line %Id.", ptStart.y + 1, ptEnd.y + 1 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

## 大型檔案

在大型檔案中，行和欄的編號可能超過 20 億。請使用 `INT_PTR`、`UINT_PTR` 和 `POINT_PTR` 類型表示行和位置，而不要使用 `int`。

## 另請參閱

- [處理行 (教學)](lines)
- [Editor\_GetCaretPos](../macro/editor_getcaretpos)
- [POINT\_PTR](../structure/point_ptr)
- [處理選取範圍 (教學)](selections)
- [外掛程式參考的用語](../terms)
