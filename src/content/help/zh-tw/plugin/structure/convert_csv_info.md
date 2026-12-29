# CONVERT\_CSV\_INFO

用於 [EE\_CONVERT\_CSV](../message/ee_convert_csv) 訊息。

```cpp
typedef struct _CONVERT_CSV_INFO {
	UINT cbSize;
	int iDestMode;
	UINT nFlags;
	int nSepCount;
	const int* pcxSepWidths;
} CONVERT_CSV_INFO;
```

## 欄位

`cbSize`

指定 sizeof( CONVERT\_CSV\_INFO )。

`iDestMode`

指定目前的文件所要轉換成的 CSV 格式的索引。0 表示固定寬度的欄格式（非 CSV）。1 表示**自訂** 對話方塊中 **CSV 格式** 頁面上的第一個定義的格式（預設情況下是「逗號分隔」）。

`nFlags`

您能指定一個以下值的組合。

| 值 | 含義 |
| --- | --- |
| CSV\_HALF\_WIDTH | 假定所有字元為半形字元以提高速度。 |
| CSV\_DISCARD\_UNDO | 丟棄復原資訊以提高速度。 |
| CSV\_TRUNCATE\_UNFIT | 截斷字串如果字串長於欄寬。支援 23.0 或之後的版本。 |
| CSV\_PROMPT\_INVALID | 發出警告如果偵測到無效格式。支援 23.0 或之後的版本。 |

`nSepCount`

如果目前的文件是非 CSV 文件，並且要將目前的固定欄寬的文件轉換為 CSV 文件，則此參數指定分隔符號數，並且它必須與在 `pcxSepWidths` 參數中指定的陣列大小相同。如果目前的文件是 CSV 文件，則可忽略此參數。

`pcxSepWidths`

如果 `nSepCount` 參數不是零，則指定表示分隔符號之間的寬度的整數陣列。

## 版本

支援 EmEditor Professional 19.8 或之後的版本。
