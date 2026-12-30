# Editor\_BatchFindReplace

搜尋或取代多個字串。您能直接用該內嵌函式或明確地傳送 [EE\_FIND\_REPLACE](../message/ee_find_replace) 訊息。

```cpp
HRESULT Editor_BatchFindReplace( HWND hwnd, FIND_REPLACE_INFO* pBatchArray, UINT nBatchCount, UINT64 nBatchFlags, UINT64* pnTotalCount );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pBatchArray`

指標指向 [FIND\_REPLACE\_INFO 結構](../structure/find_replace_info) 的陣列。如果第一個結構的 `pszReplace` 為 NULL，則只會搜尋字串。否則會取代字串，並且必須在 `nBatchFlags` 中指定 FLAG\_REPLACE\_ALL。如果其他結構的 `pszReplace` 為 NULL，則該字串會被取代為空字串。在任何結構中，`pszFind` 都不能是 NULL。

`nBatchCount`

指定在 `pBatchArray` 參數中指定的 FIND\_REPLACE\_INFO 結構的數量。

`nBatchFlags`

\[in\] 指定一個以下值的組合。

| 值 | 含義 |
| --- | --- |
| FLAG\_FIND\_AROUND | 移動到文字的開始/結束處。 |
| FLAG\_FIND\_BOL | 規則運算式 ‘^’ 可符合選取部分的開頭。 |
| FLAG\_FIND\_BOOKMARK | 在有符合的字串的行上設定書籤。 |
| FLAG\_FIND\_COUNT | 計算符合字串的出現次數。 |
| FLAG\_FIND\_COUNT\_FREQUENCY | 根據擷取結果建立一個常用字串表。必須與 FLAG\_FIND\_EXTRACT 合用，並且必須與 FLAG\_FIND\_LINE\_ONLY 或 FLAG\_FIND\_MATCHED\_ONLY 合用。必須啟用索引標籤。 |
| FLAG\_FIND\_EMBEDDED\_NL | 在 CSV 文件中只符合嵌入式換行，不符合其他換行。 |
| FLAG\_FIND\_EOL | 規則運算式 ‘$’ 可符合選取部分的末尾。 |
| FLAG\_FIND\_EXTRACT | 把符合的行擷取到一個新文件中。 |
| FLAG\_FIND\_FILENAMES\_ONLY | 僅擷取檔案名稱。必須與 FLAG\_FIND\_EXTRACT 合用。不能與 FLAG\_FIND\_LINE\_ONLY 或 FLAG\_FIND\_MATCHED\_ONLY 合用。 |
| FLAG\_FIND\_LINE\_ONLY | 僅擷取包含搜尋字串的整行。此值與 FLAG\_FIND\_OUTPUT\_DISPLAY 相同。必須與 FLAG\_FIND\_EXTRACT 合用。 |
| FLAG\_FIND\_MATCHED\_ONLY | 僅擷取符合的字串。必須與 FLAG\_FIND\_EXTRACT 合用。 |
| FLAG\_FIND\_FUZZY | 使用模糊比對。支援 22.0 或之後的版本。 |
| FLAG\_FIND\_LOOKAROUND | 只在選取範圍內進行規則運算式搜尋時用合樣判斷提示。 |
| FLAG\_FIND\_MULTI | 執行 **多項尋找/取代全部**。如果未指定，則執行 **批次尋找/取代全部**。支援 21.7 或之後的版本。 |
| FLAG\_FIND\_NEXT | 從游標處往下搜尋字串。如果沒有設定該旗標，則往上搜尋字串。 |
| FLAG\_FIND\_NO\_PROMPT | 即使未找到任何字串，也禁止顯示對話方塊。 |
| FLAG\_FIND\_OPEN\_DOC | 在同一個框架視窗中搜尋所有開啟的文件。 |
| FLAG\_FIND\_OUTPUT | 在輸出列中以清單形式顯示擷取結果。 必須與 FLAG\_FIND\_EXTRACT 結合使用。 |
| FLAG\_FIND\_REGEX\_BOOST | 把 Boost.Regex 作為規則運算式引擎。 |
| FLAG\_FIND\_REGEX\_ONIGMO | 把 Onigmo 作為規則運算式引擎，Ruby 語法。 |
| FLAG\_FIND\_REGEX\_ONIGMO\_PERL | 使用 Onigmo 作為規則運算式引擎，Perl 語法。支援 24.4 或之後的版本。 |
| FLAG\_FIND\_SEPARATE\_CRLF | 區分 CR 和 LF 。 |
| FLAG\_FIND\_SEL\_ONLY | 僅在選取範圍內搜尋。 |
| FLAG\_FIND\_SELECT\_ALL | 選取所有符合的字串。 |
| FLAG\_REPLACE\_ALL | 取代所有符合結果。 |
| FLAG\_REPLACE\_SEL\_ONLY | 當與 FLAG\_REPLACE\_ALL 一起指定時，僅取代選取範圍中的內容。 |

`pnTotalCount`

\[out\] 指定一個指向變數的指標，當 nBatchFlags 包含 FLAG\_FIND\_COUNT、FLAG\_FIND\_BOOKMARK、FLAG\_FIND\_SELECT\_ALL、FLAG\_FIND\_EXTRACT 或 FLAG\_REPLACE\_ALL 時，該變數將接收出現的次數。此參數可以是 NULL。如果函式失敗，變數不會變更。

## 返回值

如果找到搜尋字串，返回 S\_OK。如果找不到則返回 S\_FALSE。但是，如果指定了 FLAG\_REPLACE\_ALL、FLAG\_FIND\_COUNT、FLAG\_FIND\_SELECT\_ALL、FLAG\_FIND\_BOOKMARK 或 FLAG\_FIND\_EXTRACT，即使找不到字串也會返回 S\_OK。此時請檢查符合項目的數目。如果發生錯誤，返回值是負數。如果一個使用者取消搜尋，負數值包含 E\_ABORT，如果發生嚴重錯誤，返回 E\_FAIL。如果結構的 `cbSize` 成員無效，或者指定了批次取代而沒有指定 FLAG\_REPLACE\_ALL，也會返回 E\_FAIL。如果指定的旗標不能一起使用，則返回 E\_INVALIDARG。如果指定了 FLAG\_FIND\_SELECT\_ALL 但多重選取已停用，也會返回 E\_INVALIDARG。如果指定了 FLAG\_FIND\_SEL\_ONLY 但沒有選取任何內容，會返回 E\_NO\_SELECTION。在快速檢視模式中，如果指定了取代字串，除非已啟用編輯，否則返回值為 E\_NOTIMPL。如果指定了 FLAG\_FIND\_INSERT\_COLUMN、FLAG\_FIND\_NUMBER\_RANGE、FLAG\_FIND\_FUZZY 或 FLAG\_FIND\_LINK\_FILE，也會返回 E\_NOTIMPL。

## 範例

以下範例會一次取代三個單字。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LPCWSTR aPairs[][2] = {
		{ L"colour", L"color" },
		{ L"centre", L"center" },
		{ L"grey", L"gray" },
	};
	FIND_REPLACE_INFO aInfo[_countof( aPairs )] = { 0 };
	for( int i = 0; i < _countof( aPairs ); i++ ){
		aInfo[i].cbSize = sizeof( FIND_REPLACE_INFO );
		aInfo[i].nFlags = FLAG_FIND_CASE | FLAG_FIND_ONLY_WORD;
		aInfo[i].pszFind = aPairs[i][0];
		aInfo[i].pszReplace = aPairs[i][1];
	}
	UINT64 nCount = 0;
	Editor_BatchFindReplace( hwndView, aInfo, _countof( aInfo ), FLAG_REPLACE_ALL | FLAG_FIND_NO_PROMPT, &nCount );

	WCHAR sz[80];
	swprintf_s( sz, L"%llu words were replaced.", nCount );
	Editor_SetStatusW( hwndView, sz );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 Version 19.9 或之後的版本。
