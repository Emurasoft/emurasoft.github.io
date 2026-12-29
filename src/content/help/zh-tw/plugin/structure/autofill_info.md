# AUTOFILL\_INFO

用於 [EE\_AUTOFILL](../message/ee_autofill) 訊息。

```cpp
typedef struct _AUTOFILL_INFO {
	UINT cbSize;
	POINT_PTR ptSrcCellStart;
	POINT_PTR ptSrcCellEnd;
	POINT_PTR ptDestCellStart;
	POINT_PTR ptDestCellEnd;
	DWORD dwFlags;
	INT64 nIncrement;
} AUTOFILL_INFO;
```

## 成員

`cbSize`

以位元組為單位的資料結構大小。在傳送 [EE\_AUTOFILL](../message/ee_autofill) 訊息之前，把這個成員設為 sizeof ( AUTOFILL\_INFO )。

`ptSrcCellStart`

指定來源範圍的第一個儲存格。`x` 成員是欄的索引，從零開始；`y` 成員是邏輯行號，從零開始。其他三個位置也以相同的方式指定。

`ptSrcCellEnd`

指定來源範圍的最後一個儲存格。

`ptDestCellStart`

指定目標範圍的第一個儲存格。若要垂直填滿，目標範圍的欄必須與來源範圍相同；若要水平填滿，目標範圍的行必須與來源範圍相同。否則，訊息會失敗並返回 E\_INVALIDARG。

`ptDestCellEnd`

指定目標範圍的最後一個儲存格。

`dwFlags`

指定一個下列值的組合。

| 值 | 含義 |
| --- | --- |
| FLAG\_FILL\_DEFAULT | EmEditor 決定填充到目標儲存格的值。 |
| FLAG\_FILL\_COPY | 將來源範圍中的值複製到目標範圍，必要時重複。 |
| FLAG\_FILL\_SERIES | 將來源範圍中的值作為一數列延伸到目標範圍。 |
| FLAG\_FILL\_FLASH | 執行快速填入操作，即根據檢測到的模式將來源範圍內的值延伸到目標範圍。該旗標僅適用於垂直方向。 |
| FLAG\_FILL\_DONT\_OVERWRITE | 自動填滿操作不會覆寫目標範圍中的現有儲存格。不能與 FLAG\_FILL\_FLASH 結合使用。 |
| FLAG\_FILL\_REPEAT | 遇到非空儲存格時，自動填滿操作會以新的值重複執行。不能與 FLAG\_FILL\_FLASH 結合使用。 |
| FLAG\_FILL\_EXPAND\_SELECTION | 自動填滿操作後選取目標儲存格。 |

`nIncrement`

如果來源範圍只指定了一個儲存格，並且 **FLAG\_FILL\_SERIES** 被指定為 `dwFlags` 的參數，那麼可以在這指定數列的增量數。

## 版本

支援 EmEditor 17.5 或之後的版本。
