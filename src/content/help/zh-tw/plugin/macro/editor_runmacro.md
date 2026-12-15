# Editor\_RunMacro

運行一個巨集。您能直接用該內嵌函式或明確地發送 [EE\_RUN\_MACRO](../message/ee_run_macro)
消息。

```cpp
HRESULT Editor_RunMacro( HWND hwnd, UINT nFlags, UINT nDefMacroLang, LPCWSTR pszMacroFile, LPCWSTR pszText, const POINT_PTR* pptOrgPos, const POINT_PTR* pptCodePos, POINT_PTR* pptErrorPos, HGLOBAL* phstrResult );
```

## 參數

`hwnd`

指定 EmEditor 視圖或框架的視窗控制代碼。

`nFlags`

指定下列值之一，可以與 MACRO\_SYNC\_ONLY 組合。

|     |     |
| --- | --- |
| RUN\_FILE | pszMacroFile 參數有效。 |
| RUN\_TEXT | pszText 參數有效。 |
| MACRO\_SYNC\_ONLY | 同步執行巨集。 |

`nDefMacroLang`

指定下列值之一。

|     |     |
| --- | --- |
| MACRO\_LANG\_JSCRIPT | 該巨集是 JScript。 |
| MACRO\_LANG\_V8 | 該巨集是 V8。 |
| MACRO\_LANG\_VBSCRIPT | 該巨集是 VBScript。 |
| MACRO\_LANG\_UNKNOWN | 該巨集語言未知。 |

`pszMacroFile`

指定您想要運行的巨集檔案的路徑以及名稱。

`pszText`

在內存上指定您想要運行的一段巨集文字。

`pptOrgPos`

指定巨集的原始位置。

`pptCodePos`

指定巨集的代碼位置。

`pptErrorPos`

接收巨集的錯誤位置。

`phstrResult`

接收句柄來輸出巨集返回的字串。調用方負責使用 GlobalFree 函數來釋放該句柄。

## 返回值

返回值是下列值之一。

|     |     |
| --- | --- |
| S\_OK | 成功。 |
| S\_FALSE | 存在一個巨集錯誤，如語法錯誤。 |
| S\_EDIT\_TEMP | 存在一個巨集錯誤，但無法打開源代碼來編輯因為源代碼不是一個文字檔案。調用方應當用被按照 ptErrorPos 參數提供的信息設置的游標位置來打開源檔案。 |
| E\_FAIL | 存在一個嚴重錯誤。 |

## 支持版本

支持 EmEditor 9.00 或之後的版本。
