# UNPIVOT\_INFO

用於 [EE\_UNPIVOT](../message/ee_unpivot) 消息中。

```cpp
typedef struct _UNPIVOT_INFO {
	UINT cbSize;
	UINT nFlags;
	LPCWSTR pszSelect;
	LPCWSTR pszAttrLabel;
	LPCWSTR pszValueLabel;
	int nFooter;
} UNPIVOT_INFO;
```

## 欄位

`cbSize`

指定 sizeof( UNPIVOT\_INFO )。

`nFlags`

不使用。必須為 0。

`pszSelect`

指定用於選擇要取消樞紐的欄的字串。例如，"2-5", "3-", "1,3,5"。此欄位不能為空。

`pszAttrLabel`

指定要建立的屬性欄的標題標籤。

`pszValueLabel`

指定要建立的值欄的標題標籤。

`nFooter`

指定頁腳中的列數。頁腳列不會被轉換。

## 版本

支持 EmEditor Professional 21.4 或之後的版本。
