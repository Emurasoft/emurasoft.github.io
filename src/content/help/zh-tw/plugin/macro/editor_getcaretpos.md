# Editor\_GetCaretPos

檢索目前的游標位置。您能直接用該內嵌函式或明確地發送 [EE\_GET\_CARET\_POS](../message/ee_get_caret_pos) 消息。

```cpp
void Editor_GetCaretPos( HWND hwnd, int nLogical, POINT_PTR* pptPos );
```

## 參數

`hwnd`

指定 EmEditor 視圖或框架的視窗控制代碼。

`nLogical`

指定下列值之一。

| 值 | 含義 |
| --- | --- |
| POS\_VIEW | 顯示坐標 |
| POS\_LOGICAL\_A | 邏輯坐標 (把雙位元字元計為兩個) |
| POS\_LOGICAL\_W | 邏輯坐標 (把雙位元字元計為一個) |

`pptPos`

指標至一個會接收目前的游標位置的 [POINT\_PTR 結構](../structure/point_ptr) that will receive the current cursor position.

## 返回值

不使用返回值。
