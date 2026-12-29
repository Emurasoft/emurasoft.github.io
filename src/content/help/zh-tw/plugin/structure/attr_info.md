# ATTR\_INFO

Used by [EE\_GET\_ATTR](../message/ee_get_attr) message.

```cpp
typedef struct _ATTR_INFO {
	size_t cbSize; // in
	POINT_PTR ptLogical; // in
	UINT nFlags; // in
	UINT nAttr; // out
	WCHAR szConfigScope[MAX_CONFIG_NAME]; // out
	WCHAR szConfigDoc[MAX_CONFIG_NAME]; // out
} ATTR_INFO;
```

## 成員

`cbSize`

\[In\] 以位元組為單位的資料結構大小。在傳送 [EE\_GET\_ATTR](../message/ee_get_attr) 訊息之前，把這個成員設為sizeof ( ATTR\_INFO )。

`ptLogical`

\[In\] 指定邏輯座標中資訊能被檢索的位置。

`nFlags`

\[In\] 從如下值中指定一個組合。

| 值 | 含義 |
| --- | --- |
| AI\_NEED\_CONFIG\_SCOPE | 需要使用中的文件上指定位置處的組態名稱 (範圍)。 |
| AI\_NEED\_CONFIG\_DOC | 需要為使用中的文件選取的組態名稱。 |
| AI\_NEED\_ATTR\_SUB | 需要指定位置處的屬性 (nAttr)。 |
| AI\_NEED\_ALL | 需要以上全部資訊。 |

`nAttr`

\[Out\] 該成員包含下列值之一。

| 值 | 含義 |
| --- | --- |
| ATTR\_NONE | 標準文字。 |
| ATTR\_COMMENT | 一個註解。 |
| ATTR\_DOUBLE\_QUOTE | 在雙引號內。 |
| ATTR\_SINGLE\_QUOTE | 在單引號內。 |
| ATTR\_TAG | 在一個標籤內。 |

`szConfigScope`

\[In, Out\] 如果 nFlags 包含 AI\_NEED\_CONFIG\_SCOPE，該成員包含使用中的文件上指定位置處的組態名稱 (範圍)。每次呼叫之前，請將此成員設為空字串。否則，可能會保留舊的文字。

`szConfigDoc`

\[Out\] 如果 nFlags 包含 AI\_NEED\_CONFIG\_DOC，該成員包含為使用中的文件選取的組態名稱。

## 支援版本

支援 EmEditor 9.00 或之後的版本。
