# Editor\_ExtractFrequent

將常用字串擷取到新文件中。您能直接用該內嵌函式或明確地傳送 [EE\_EXTRACT\_FREQUENT](../message/ee_extract_frequent) 訊息。

```cpp
LRESULT Editor_ExtractFrequent( HWND hwnd, UINT nType, UINT nNumOfLines, UINT iCsvFormat, UINT64 nFlags, LPCWSTR pszIgnore );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nType`

指定以下值之一。

| 值 | 含義 |
| --- | --- |
| FREQ\_TYPE\_LINES | 建立一個常用行清單。 |
| FREQ\_TYPE\_WORDS | 建立一個常用詞清單。單字是由非字母數字字元包圍的字串，可以透過在 **自訂** 對話方塊中的 [**編輯** 頁面](../../dlg/customize/edit/index) 上的 **將下列字元識別為字母數字** 文字方塊來自訂。 |
| FREQ\_TYPE\_CELLS | 建立一個常用儲存格清單。 |
| FREQ\_TYPE\_IPV4 | 建立一個常用 IPv4 位址清單。 |
| FREQ\_TYPE\_IPV6 | 建立一個常用 IPv6 位址清單。 |
| FREQ\_TYPE\_URI | 建立一個常用 URI 的清單。支援 24.0 或之後的版本。 |
| FREQ\_TYPE\_EMAIL | 建立一個常用電子郵件地址清單。支援 24.0 或之後的版本。 |

`nNumOfLines`

指定要擷取的最大字串數。實際輸出可能會超過此數字，以便包括以同一頻率偵測到的所有字串。如果為 0，則使用上次在 **擷取常用字串** 對話方塊中指定的數字。

`iCsvFormat`

指定要顯示的 CSV 格式的索引，從 1 開始。如果為 0，則使用上次在 **擷取常用字串** 對話方塊中選擇的格式。

`nFlags`

指定以下值的組合。

| 值 | 含義 |
| --- | --- |
| FLAG\_FIND\_CASE | 大小寫需符合。 |
| FLAG\_FIND\_OPEN\_DOC | 在同一個框架視窗中，搜尋所有開啟的文件。 |
| FLAG\_FIND\_SEL\_ONLY | 僅在選取範圍內搜尋。如果與 FLAG\_FIND\_OPEN\_DOC 合用，則會忽略。 |

`pszIgnore`

指定在計算常用字串時要忽略的字串。多個字串必須用換行符 (\\n) 分隔。此值可以是 NULL。

## 返回值

如果發生錯誤，則返回值為負。

必須啟用索引標籤。否則，函式會失敗。

## 範例

以下範例會在新文件中列出最常出現的 10 個單字。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_ExtractFrequent( hwndView, FREQ_TYPE_WORDS, 10, 0, 0, L"" );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor Professional 21.9 或之後的版本。
