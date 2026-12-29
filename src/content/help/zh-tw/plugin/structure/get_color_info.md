# GET\_COLOR\_INFO

用於 [EE\_GET\_COLOR](../message/ee_get_color) 訊息。

```cpp
typedef struct _GET_COLOR_INFO {
	UINT cbSize;
	BOOL bFind;
	UINT nIndex;
	COLORREF clrText;
	COLORREF clrBack;
	int nAttr;
} GET_COLOR_INFO;
```

## 欄位

`cbSize`

\[In\] 以位元組為單位的資料結構大小。在傳送 [EE\_GET\_COLOR](../message/ee_get_color) 訊息之前，把該成員設為 sizeof( GET\_COLOR\_INFO )。

`bFind`

\[in\] 指定 TRUE 如果檢索尋找的顏色，或 FALSE 如果檢索其他部分的顏色。

`nIndex`

\[in\] 指定索引來檢索顏色。如果 bFind 是 FALSE，索引必須小於 MAX\_SMART\_COLOR。如果 bFind 是 TRUE，索引 0 表示尋找的顏色，1 或更大的索引表示醒目提示的搜尋字串的顏色。

`clrText`

\[out\] 該成員包含文字顏色在從 [EE\_GET\_COLOR](../message/ee_get_color) 訊息返回後。該值可以是一個顏色的 RGB 值或下列的值之一。

| 值 | 含義 |
| --- | --- |
| DEFAULT\_COLOR | 使用 Windows 系統顏色。 |
| TRANSPARENT\_COLOR | 顏色是透明的。 |

`clrBack`

\[out\] 該成員包含背景顏色在從 [EE\_GET\_COLOR](../message/ee_get_color) 訊息返回後。該值可以是一個顏色的 RGB 值或下列的值之一。

| 值 | 含義 |
| --- | --- |
| DEFAULT\_COLOR | 使用 Windows 系統顏色。 |
| TRANSPARENT\_COLOR | 顏色是透明的。 |

`nAttr`

\[out\] 該成員包含樣式在從 [EE\_GET\_COLOR](../message/ee_get_color) 訊息返回後。該值可以是一個顏色的 RGB 值或下列的值之一。

| 值 | 含義 |
| --- | --- |
| SMART\_COLOR\_FONT\_NORMAL | 字型為標準。 |
| SMART\_COLOR\_FONT\_UNDERLINE | 字型帶底線。 |
| SMART\_COLOR\_FONT\_BOLD | 字型是粗體。 |
| SMART\_COLOR\_FONT\_ITALIC | 字型是斜體。 |
| SMART\_COLOR\_FONT\_WIGGLY | 字型彎曲。 |
| SMART\_COLOR\_FONT\_DOTTED | 如果是行，指定的行帶虛線。 |
| SMART\_COLOR\_FONT\_THICK\_LINE | 如果是行，指定的行是粗線。 |

## 支援版本

支援 EmEditor 14.4 或之後的版本。
