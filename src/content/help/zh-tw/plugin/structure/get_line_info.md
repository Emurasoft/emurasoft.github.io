# GET\_LINE\_INFO

用於 [Editor\_GetLineA](../macro/editor_getlinea)
和 [Editor\_GetLineW](../macro/editor_getlinew)
內嵌函式 ( [EE\_GET\_LINEA](../message/ee_get_linea) 和
[EE\_GET\_LINEW](../message/ee_get_linew) 訊息) 中。

```cpp
typedef struct _GET_LINE_INFO {
	UINT_PTR cch;
	UINT flags;
	UINT_PTR yLine;
	BYTE byteCrLf;
	HEEDOC hDoc;
} GET_LINE_INFO;
```

## 欄位

`cch`

指定接收文字的緩衝區的大小，包括終止空字元。對於 [Editor\_GetLineA](../macro/editor_getlinea) 內嵌函式 ( [EE\_GET\_LINEA](../message/ee_get_linea) 訊息)，以位元組為單位；對於 [Editor\_GetLineW](../macro/editor_getlinew) 內嵌函式 ( [EE\_GET\_LINEW](../message/ee_get_linew) 訊息)，以字元為單位。如果指定為零，返回值是緩衝區所需的大小，單位相同。

`flags`

該參數的低位字是一個下列值的組合。

| 值 | 含義 |
| --- | --- |
| FLAG\_LOGICAL | 指定 `yLine` 欄位使用邏輯坐標。 |
| FLAG\_WITH\_CRLF | 新增返回代碼到文字上。 |
| FLAG\_GET\_CRLF\_BYTE | 指示 `byteCrLf` 欄位要裝滿表示換行方式的旗標。FLAG\_LOGICAL 同樣必須被指定。 |

該參數的高字為目標文件的索引。應在旗標的較高字處指定從 1 開始的索引。如果在旗標的較高字處指定 0，則目前使用中的文件將成為目標。如果在旗標的較高字處指定了 USE\_HDOC，則 `hDoc` 欄位指定目標文件的控制代碼。

`yLine`

指定要檢索的文字的行號，從零開始。

`byteCrLf`

檢索表示指定行的換行方式的旗標。這個欄位僅用在當在 `flags` 欄位處指定 FLAG\_LOGICAL 以及 FLAG\_GET\_CRLF\_BYTE 時。

| 值 | 含義 |
| --- | --- |
| 0 | CR+LF 或檔案末尾。 |
| FLAG\_CR\_ONLY | 僅 CR。 |
| FLAG\_LF\_ONLY | 僅 LF。 |
| FLAG\_COL\_CONT | 沒有換行字元。該行是一個接續到下一行的超長行。 |

`hDoc`

指定目標文件的控制代碼。只有在 `flags` 欄位的較高字處指定了 USE\_HDOC 時，才使用該欄位。
