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

指定記憶體中您想要執行的一段巨集文字。

`nFlags`

指定下列值之一。

| 值 | 含義 |
| --- | --- |
| RUN\_FILE | pszMacroFile 參數有效。 |
| RUN\_TEXT | pszText 參數有效。 |

可以組合下列值。

| 值 | 含義 |
| --- | --- |
| MACRO\_SYNC\_ONLY | 同步執行巨集。支援 22.2 或之後的版本。 |

`nDefMacroLang`

指定下列值之一。

| 值 | 含義 |
| --- | --- |
| MACRO\_LANG\_JSCRIPT | 該巨集是 JScript。 |
| MACRO\_LANG\_V8 | 該巨集是 V8。支援 22.1 或之後的版本。 |
| MACRO\_LANG\_VBSCRIPT | 該巨集是 VBScript。 |
| MACRO\_LANG\_UNKNOWN | 該巨集語言未知。 |

`ptOrgPos`

指定巨集透過其 `Interface` 物件的 `x` 和 `y` 屬性讀取的位置，從零開始。巨集取得的值則從 1 開始。如果您不需要，請指定 { 0, 0 }。

`ptCodePos`

指定巨集文字在您的文件中的位置，從零開始。EmEditor 會將它加到錯誤的位置。如果文字不是文件的一部分，請指定 { 0, 0 }。

`ptErrorPos`

輸出。如果返回值是 S\_EDIT\_TEMP，則接收錯誤的位置，從零開始。否則，不會變更。

`hstrResult`

輸出。接收巨集所返回的輸出字串的控制代碼。呼叫方負責使用 GlobalFree 函式來釋放該控制代碼。

## 支援版本

支援 EmEditor 9.00 或之後的版本。
