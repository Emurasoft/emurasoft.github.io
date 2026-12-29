# HISTORY\_INFO

用於 [EVENT\_HISTORY 事件](../event/index) 中。在快速檢視模式中，不會傳送此事件。

```cpp
typedef struct _HISTORY_INFO {
	size_t cbSize;
	UINT nFlags;
	POINT_PTR ptTop;
	POINT_PTR ptBottom;
	UINT nChar;
	LPCWSTR pszString;
} HISTORY_INFO;
```

## 成員

`cbSize`

此資料結構的大小，以位元組為單位。在接收 EVENT\_HISTORY 事件之前，此成員應為 sizeof( HISTORY\_INFO )。

`nFlags`

指定下列值的組合。以 HISTORY\_TYPE\_MASK 遮罩後的值是操作的類型，例如 HISTORY\_INSERT\_CHAR。plugin.h 中定義的其他 HISTORY\_\* 類型和旗標也可能被設定。

| 值 | 含義 |
| --- | --- |
| HISTORY\_INSERT\_CHAR | 插入了一個字元。 |
| HISTORY\_BACK\_SPACE | 按了 Backspace 鍵刪除字元。 |
| HISTORY\_DELETE\_CHAR | 按了 Delete 鍵刪除字元。 |
| HISTORY\_INSERT\_STRING | 插入了一個字串。 |
| HISTORY\_DELETE\_STRING | 刪除了一個字串。 |
| HISTORY\_MODIFIED | 在這次變更之前，文件已經被修改過。輸入字元時不會設定此旗標。 |
| HISTORY\_COMBINED | 此歷史記錄事件應與之前的事件合併。 |
| HISTORY\_CR\_ONLY | 被刪除的字元僅是 CR。 |
| HISTORY\_LF\_ONLY | 被刪除的字元僅是 LF。 |
| HISTORY\_SEL\_BOX | 插入的字串是一個垂直選取。 |
| HISTORY\_INSIDE\_UNDO | 該操作在復原命令內。 |
| HISTORY\_INSIDE\_REDO | 該操作在重做命令內。 |

對於內部使用的變更，EmEditor 也會傳送其他值。請忽略此表中沒有的值。

`ptTop`

變更的位置，以邏輯座標表示，從 0 開始。如果類型是 HISTORY\_INSERT\_CHAR，這是插入的字元之後的位置。如果類型是 HISTORY\_BACK\_SPACE 或 HISTORY\_DELETE\_CHAR，這是被刪除的字元原來所在的位置。如果類型是 HISTORY\_INSERT\_STRING，這是插入的字串開始的位置。如果類型是 HISTORY\_DELETE\_STRING，這是被刪除的字串原來開始的位置。

`ptBottom`

如果類型是 HISTORY\_INSERT\_STRING，這是插入的字串結束的位置。否則，請勿使用此成員。

`nChar`

如果類型是 HISTORY\_INSERT\_CHAR，此成員包含插入的字元。如果類型是 HISTORY\_BACK\_SPACE 或 HISTORY\_DELETE\_CHAR，此成員包含被刪除的字元。

`pszString`

如果類型是 HISTORY\_DELETE\_STRING，此成員包含被刪除的字串。如果類型是 HISTORY\_INSERT\_STRING，此成員可能包含插入的字串，但對於某些操作，它是空的。若要檢索插入的文字，請使用 `ptTop` 和 `ptBottom`。

此結構不是副本。如果您在事件中變更 `ptTop` (如果類型是 HISTORY\_INSERT\_STRING，則為 `ptBottom`)，EmEditor 可能會將游標移動到該位置。如果您不希望如此，請勿變更此結構。

## 支援版本

支援 EmEditor 9.00 或之後的版本。
