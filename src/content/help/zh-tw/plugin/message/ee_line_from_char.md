# EE\_LINE\_FROM\_CHAR

檢索包含指定字元索引 (序列位置) 的行的索引。字元索引是從整個文字的開頭算起的索引，從零開始。換行字元也會計算在內：CR+LF 計為兩個字元，僅 CR 或僅 LF 計為一個字元。您能明確地傳送該訊息或用 [Editor\_LineFromChar](../macro/editor_linefromchar) 內嵌函式。

```cpp
EE_LINE_FROM_CHAR
wParam = (WPARAM) (int) nLogical;
lParam = (LPARAM) (UINT_PTR) nSerialIndex;
```

## 參數

`nLogical`

指定下列值之一。

| 值 | 含義 |
| --- | --- |
| POS\_VIEW | 顯示座標 |
| POS\_LOGICAL\_A | 邏輯座標 (把雙位元組字元計為兩個) |
| POS\_LOGICAL\_W | 邏輯座標 (把雙位元組字元計為一個) |

`nSerialIndex`

指定要檢索其行號的行所包含的字元的字元索引。如果參數是 -1，EE\_LINE\_FROM\_CHAR 檢索目前行 (游標所在行) 的行號。

## 返回值

返回值是從零開始的、包含由 `nSerialIndex` 指定的字元索引的行號。在 26.5.3 和更早的版本中，在快速檢視模式中，即使使用顯示座標，也會計入被篩選隱藏的行。
