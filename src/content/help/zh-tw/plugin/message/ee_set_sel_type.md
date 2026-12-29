# EE\_SET\_SEL\_TYPE

設定選取範圍狀態的類型。您能明確地傳送該訊息或用 [Editor\_SetSelType](../macro/editor_setseltype) 內嵌函式或 [Editor\_SetSelTypeEx](../macro/editor_setseltypeex) 內嵌函式。

```cpp
EE_SET_SEL_TYPE
wParam = (WPARAM) (BOOL) bNeedAlways;
lParam = (LPARAM) nSelType;
```

## 參數

`bNeedAlways`

此參數只有在 `nSelType` 為 SEL\_TYPE\_NONE 時才有作用。如果是 FALSE，會取消選取。如果是 TRUE，只會重設選取模式，選取的文字會保持選取狀態。

`nSelType`

您能從如下值中指定一個組合。然而，SEL\_TYPE\_NONE，SEL\_TYPE\_CHAR，SEL\_TYPE\_LINE，SEL\_TYPE\_BOX 不能相互組合。其中每個值都可以與 SEL\_TYPE\_KEYBOARD 或 SEL\_TYPE\_KEEP 組合使用。

| 值 | 含義 |
| --- | --- |
| SEL\_TYPE\_NONE | 沒有選擇。請參閱 `bNeedAlways`。 |
| SEL\_TYPE\_CHAR | 流選取模式。 |
| SEL\_TYPE\_LINE | 行選取模式。 |
| SEL\_TYPE\_BOX | 垂直選取模式。 |
| SEL\_TYPE\_KEYBOARD | 指定鍵盤選取模式。這個值能與另一個值進行組合。 |
| SEL\_TYPE\_KEEP | 方向鍵在不帶選取的情況下移動游標時保持選取，就像再次選擇「選取字元」或「選擇行」時一樣。這個值只有在啟用多重選取時才有效，如果同時指定了 SEL\_TYPE\_KEYBOARD，則會被忽略。 |

## 返回值

不使用。

## 支援版本

支援 EmEditor 3.00 或之後的版本。然而，bNeedAlways 支援 EmEditor 5.00 或之後的版本。在前幾個版本中，bNeedAlways 被假定為 FALSE。
