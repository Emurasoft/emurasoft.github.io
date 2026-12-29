# 名稱、圖示和功能表文字 (教學)

類別的 `enum` 中的常數會告訴 EmEditor 外掛程式的外觀。如需完整清單，請參閱[所需的成員變數](../member_variables/index)。 {{win}}

## 文字

文字是資源檔中的字串。您可以在所有位置使用同一個字串，也可以為每個位置使用不同的字串：

| 常數 | 文字顯示的位置 |
| --- | --- |
| `_IDS_NAME` | **自訂外掛程式** 對話方塊的清單 |
| `_IDS_MENU` | **外掛程式** 功能表 |
| `_IDS_STATUS` | 狀態列，以及工具列按鈕的工具提示 |
| `_IDS_VER` | **自訂外掛程式** 對話方塊中的版本 |

`_IDS_STATUS` 的字串可以分成兩個部分，中間以 `\n` 分隔。第一個部分用於狀態列，第二個部分用於工具提示：

```
STRINGTABLE
BEGIN
	IDS_NAME     "Word Marker"
	IDS_MENU     "&Mark Words"
	IDS_STATUS   "Marks the words of a list in the text.\nMark Words"
	IDS_VERSION  "1.2"
END
```

功能表文字中的 `&` 會在下一個字母加上底線。使用者可以按下這個字母來選擇命令。

## 圖示

以 `_IDB_` 開頭的常數是工具列的圖片。圖片有 16 x 16 像素和 24 x 24 像素兩種大小，並分為一般、醒目提示和停用三種狀態。如同[您的第一個外掛程式 (教學)](first_plugin)，所有常數都可以使用同一張圖片。`_MASK_TRUE_COLOR` 的顏色會變成透明。

如果圖片沒有顯示，請使用小畫家將圖片重新儲存為 24 位元的點陣圖。

## 勾選標記

可以開啟和關閉的外掛程式 (例如具有自訂列的外掛程式) 可以顯示其狀態。請在 `QueryStatus` 中設定 `*pbChecked`。如果 `QueryStatus` 傳回 FALSE，外掛程式會顯示為灰色，無法使用：

```cpp
BOOL CMyFrame::QueryStatus( HWND hwndView, LPBOOL pbChecked )
{
	*pbChecked = FALSE;
	return Editor_GetSelTypeEx( hwndView, 0 ) != SEL_TYPE_NONE;   // 只有選取文字時才可用
}
```

EmEditor 會經常呼叫這個函式，因此它必須快速完成。如果狀態因 EmEditor 不知道的原因而變更，請呼叫 [`Editor_UpdateToolbar`](../macro/editor_updatetoolbar)。

## 另請參閱

- [多種語言的文字 (教學)](localized)
- [匯出函式](../exports/index)
