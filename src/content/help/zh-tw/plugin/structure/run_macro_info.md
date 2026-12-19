# RUN\_MACRO\_INFO

用於 [EE\_RUN\_MACRO](../message/ee_run_macro) 訊息。

```cpp
typedef struct _RUN_MACRO_INFO {
	size_t cbSize;
	LPCWSTR pszMacroFile;
	LPCWSTR pszText;
	UINT nFlags;
	int nDefMacroLang;
	POINT_PTR ptOrgPos;
	POINT_PTR ptCodePos;
	POINT_PTR ptErrorPos;
	HGLOBAL hstrResult;
} RUN_MACRO_INFO;
```

## 成員

`cbSize`

以位元組為單位的資料結構大小。在傳送 EE\_RUN\_MACRO 訊息之前，把該成員設為 sizeof( RUN\_MACRO\_INFO )。

`pszMacroFile`

指定您想要執行的巨集檔案的路徑以及檔案名稱。

`pszText`

在記憶體中指定您想要執行的一段巨集文字。

`nFlags`

指定下列值之一。

| 值 | 含義 |
| --- | --- |
| RUN\_FILE | pszMacroFile 參數有效。 |
| RUN\_TEXT | pszText 參數有效。 |

可以組合下列值。

| 值 | 含義 |
| --- | --- |
| MACRO\_SYNC\_ONLY | 同步執行巨集。 |

`nDefMacroLang`

指定下列值之一。

| 值 | 含義 |
| --- | --- |
| MACRO\_LANG\_JSCRIPT | 該巨集是 JScript。 |
| MACRO\_LANG\_V8 | 該巨集是 V8。 |
| MACRO\_LANG\_VBSCRIPT | 該巨集是 VBScript。 |
| MACRO\_LANG\_UNKNOWN | 該巨集語言未知。 |

`ptOrgPos`

指定巨集的原始位置。

`ptCodePos`

指定巨集的代碼位置。

`ptErrorPos`

接收巨集的錯誤位置。

`hstrResult`

輸出。接收控制代碼到巨集所返回的輸出字串中。呼叫方負責使用 GlobalFree 函式來釋放該控制代碼。

## 支援版本

支援 EmEditor 9.00 或之後的版本。
