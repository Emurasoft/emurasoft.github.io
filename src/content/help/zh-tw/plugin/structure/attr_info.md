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

\[In\] 以位元組為單位的資料結構大小。在發送 [EE\_GET\_ATTR](../message/ee_get_attr) 消息之前，把這個成員設為sizeof ( ATTR\_INFO )。

`ptLogical`

\[In\] 指定邏輯坐標中資訊能被檢索的位置。

`nFlags`

\[In\] 從如下值中指定一個組合。

| 值 | 含義 |
| --- | --- |
| AI\_NEED\_CONFIG\_SCOPE | 需要組態名稱 (範圍) 在使用中的文件上的指定位置處。 |
| AI\_NEED\_CONFIG\_DOC | 需要為使用中的文件選取的組態名稱。 |
| AI\_NEED\_ATTR\_SUB | 需要指定位置處的屬性 (nAttr)。 |
| AI\_NEED\_ALL | 需要以上全部資訊。 |

`nAttr`

\[Out\] 該成員包含下列值之一。

| 值 | 含義 |
| --- | --- |
| ATTR\_NONE | 標準文字。 |
| ATTR\_COMMENT | 一個注釋。 |
| ATTR\_DOUBLE\_QUOTE | 在雙引號內。 |
| ATTR\_SINGLE\_QUOTE | 在單引號內。 |
| ATTR\_TAG | 在一個標籤內。 |

`szConfigScope`

\[Out\] 該成員包含組態名稱 (範圍) 在使用中的文件上指定位置處，如果 nFlags 包含 AI\_NEED\_CONFIG\_SCOPE。

`szConfigDoc`

\[Out\] 該成員包含為使用中的文件選取的組態名稱如果 nFlags 包含 AI\_NEED\_CONFIG\_DOC。

## 支援版本

支援 EmEditor 9.00 或之後的版本。
