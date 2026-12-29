# EE\_GET\_SEL\_TYPE

獲得選取範圍狀態的類型。您能明確地傳送該訊息或用 [Editor\_GetSelType](../macro/editor_getseltype) 內嵌函式或 [Editor\_GetSelTypeEx](../macro/editor_getseltypeex) 內嵌函式。

```cpp
EE_GET_SEL_TYPE
wParam = (WPARAM) (BOOL) bNeedAlways;
lParam = (LPARAM)0;
```

## 參數

`bNeedAlways`

如果參數是 TRUE，EE\_GET\_SEL\_TYPE 即使沒有選取，也會返回選取範圍狀態的類型。如果參數是 FALSE，在沒有選取時，EE\_GET\_SEL\_TYPE 會返回 SEL\_TYPE\_NONE。如果此參數是 TRUE，則不會返回 SEL\_TYPE\_NONE，而在沒有選取時，類型通常是 SEL\_TYPE\_CHAR。若要知道是否選取了文字，請檢查 SEL\_TYPE\_SELECTED。

## 返回值

返回一個下列值的組合。SEL\_TYPE\_NONE，SEL\_TYPE\_CHAR，SEL\_TYPE\_LINE，和 SEL\_TYPE\_BOX 不能被組合。SEL\_TYPE\_KEYBOARD、SEL\_TYPE\_KEEP、SEL\_TYPE\_MULTI 和 SEL\_TYPE\_SELECTED 能與其他值組合。用 `(nSelType & SEL_TYPE_MASK)` 可以取得不含這些值的類型。如果 bNeedAlways 是 TRUE，並且文字被選取的話，一個用 SEL\_TYPE\_SELECTED 的邏輯總數會被返回。如果 bNeedAlways 是 FALSE，不會使用 SEL\_TYPE\_SELECTED。

在儲存格選取模式中，如果沒有正在編輯的儲存格，則不會回報選取的儲存格：類型與沒有選取時相同。若要檢索選取的儲存格，請使用 [Editor\_GetSelStart](../macro/editor_getselstart) 和 [Editor\_GetSelEnd](../macro/editor_getselend)，並指定 POS\_CELL\_LOGICAL。

| 值 | 含義 |
| --- | --- |
| SEL\_TYPE\_NONE | 沒有選取。 |
| SEL\_TYPE\_CHAR | 字元被選取。 |
| SEL\_TYPE\_LINE | 行被選取。 |
| SEL\_TYPE\_BOX | 垂直選取範圍被選取。 |
| SEL\_TYPE\_KEYBOARD | 用鍵盤選取。 |
| SEL\_TYPE\_KEEP | 移動游標時保持選取。 |
| SEL\_TYPE\_MULTI | 可以使用多重選取。 |
| SEL\_TYPE\_SELECTED | 已選取 (當 bNeedAlways = TRUE)。 |

## 支援版本

支援 EmEditor 3.00 或之後的版本。然而，bNeedAlways 支援 EmEditor 5.00 或之後的版本。在 5.00 之前的版本中，bNeedAlways 被假定為 FALSE。
