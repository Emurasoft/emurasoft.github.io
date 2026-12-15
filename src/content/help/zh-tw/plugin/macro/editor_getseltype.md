# Editor\_GetSelType

獲得選區狀態的類型。您能直接用該內嵌函式或明確地發送 [EE\_GET\_SEL\_TYPE](../message/ee_get_sel_type) 消息。

```cpp
int Editor_GetSelType( HWND hwnd );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

## 返回值

返回一個下列值的組合。SEL\_TYPE\_NONE，SEL\_TYPE\_CHAR，SEL\_TYPE\_LINE，和 SEL\_TYPE\_BOX 不能相互組合。SEL\_TYPE\_KEYBOARD，SEL\_TYPE\_KEEP，和 SEL\_TYPE\_MULTI 能與其他值組合。使用 `(nSelType & SEL_TYPE_MASK)` 可以取得不含這些值的類型。

| 值 | 含義 |
| --- | --- |
| SEL\_TYPE\_NONE | 沒有選取。 |
| SEL\_TYPE\_CHAR | 字元被選取。 |
| SEL\_TYPE\_LINE | 行被選取。 |
| SEL\_TYPE\_BOX | 框被選取。 |
| SEL\_TYPE\_KEYBOARD | 用鍵盤選取。 |
| SEL\_TYPE\_KEEP | 移動游標時保持選取。 |
| SEL\_TYPE\_MULTI | 可以使用多重選取。 |

## 支援版本

支援 EmEditor 3.00 或之後的版本。
