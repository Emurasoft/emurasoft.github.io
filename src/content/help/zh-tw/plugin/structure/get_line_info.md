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

該參數的低位字組是一個下列值的組合。

| 值 | 含義 |
| --- | --- |
| FLAG\_LOGICAL | 指定 `yLine` 欄位使用邏輯座標。 |
| FLAG\_WITH\_CRLF | 在文字中加入該行的換行字元。在 26.5.3 和更早的版本中，如果未指定 FLAG\_LOGICAL，文件的最後一行也會加入 CR+LF。 |
| FLAG\_GET\_CRLF\_BYTE | 指示 `byteCrLf` 欄位要裝滿表示換行方式的旗標。FLAG\_LOGICAL 同樣必須被指定。支援 10.00 或之後的版本。 |

該參數的高位字組為目標文件的索引標籤的索引。如果該索引標籤在分割視窗中有兩個文件，則以使用中的文件為目標文件。應在旗標的高位字組指定從 1 開始的索引。如果在旗標的高位字組指定 0，則目前使用中的文件將成為目標。如果在旗標的高位字組指定了 USE\_HDOC，則 `hDoc` 欄位指定目標文件的控制代碼。

`yLine`

指定要檢索的文字的行號，從零開始。該行必須存在。請先將行號與 [Editor\_GetLines](../macro/editor_getlines) 的返回值比較：返回值不一定會顯示該行不存在。

`byteCrLf`

檢索表示指定行的換行方式的旗標。只有在 `flags` 欄位中同時指定了 FLAG\_LOGICAL 和 FLAG\_GET\_CRLF\_BYTE 時，才使用這個欄位。它會是下列值之一。

| 值 | 含義 |
| --- | --- |
| 0 | CR+LF 或檔案末尾。 |
| FLAG\_CR\_ONLY | 僅 CR。 |
| FLAG\_LF\_ONLY | 僅 LF。 |
| FLAG\_COL\_CONT | 沒有換行字元。該行是一個接續到下一行的超長行。支援 20.5 或之後的版本。 |

`hDoc`

指定目標文件的控制代碼。只有在 `flags` 欄位的高位字組指定了 USE\_HDOC 時，才使用該欄位。
