# Editor\_GetFilter

檢索目前的文件的篩選字串及設定。您能用該內嵌函式或明確地傳送 [EE\_GET\_FILTER](../message/ee_get_filter) 訊息。

```cpp
int Editor_GetFilter( HWND hwnd, int iFilter, LPWSTR pszFilter, UINT cchFilter, int* piColumn, DWORD64* pnFlags, INT_PTR* pxBegin, INT_PTR* pxEnd );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`iFilter`

指定要檢索的篩選層級的索引（從 0 開始）。如果指定 -1，函式會返回篩選器的數目，並且不使用其他參數。如果指定 0 或更大的值，其他參數的指標都不能為 NULL。

`pszFilter`

指定一個緩衝區來檢索篩選字串。

`cchFilter`

用字元數指定檢索篩選字串的緩衝區的大小。緩衝區必須足以容納整個字串和終止空字元。字串不會被截斷。

`piColumn`

指定指標指向整數來檢索套用篩選的文字的欄索引，從零開始。如果篩選搜尋整行，這個索引值是 -1，如果範圍由 `pxBegin` 和 `pxEnd` 指定，則是 -2。

`pnFlags`

指定指標指向 64-bit 的整數來檢索旗標。檢索的旗標會是下列值的組合。也可能會設定其他位元。若要檢查某個值，請使用 & 運算子。

| 值 | 含義 |
| --- | --- |
| FLAG\_FIND\_BOOKMARKED\_ONLY | 僅符合書籤行。此旗標不能與 FLAG\_FIND\_UNBOOKMARKED\_ONLY 合用。 |
| FLAG\_FIND\_CASE | 大小寫需符合。 |
| FLAG\_FIND\_CR\_LF | 符合換行符號為「CR + LF」的行。此旗標必須與 FLAG\_FIND\_MATCH\_NL 結合使用。 |
| FLAG\_FIND\_CR\_ONLY | 符合換行符號為「僅 CR」的行。此旗標必須與 FLAG\_FIND\_MATCH\_NL 結合使用。 |
| FLAG\_FIND\_ESCAPE | 使用逸出序列。 |
| FLAG\_FIND\_FUZZY | 使用模糊比對。支援 22.0 或之後的版本。 |
| FLAG\_FIND\_LOGICAL\_OR | 在多個篩選級別的情況下，對前一個級別指定邏輯或 (logical OR)。 |
| FLAG\_FIND\_LF\_ONLY | 符合換行符號為「僅 LF」的行。此旗標必須與 FLAG\_FIND\_MATCH\_NL 結合使用。 |
| FLAG\_FIND\_LINK\_FILE | 指定 `pszFilter` 是連結檔案的檔案路徑，該連結檔案包含多個由換行符分隔的搜尋字串。如果一行中包含 Tab，則搜尋字串是第一個不包含 Tab的字串。 `pszFilter` 可以是相對於 EmEditor 安裝路徑的路徑。它可以包含環境變數，例如 %USERPROFILE%。支援 21.6 或之後的版本。 |
| FLAG\_FIND\_MATCH\_NL | 符合指定的換行符號。此旗標應與 FLAG\_FIND\_CR\_ONLY，FLAG\_FIND\_CR\_LF，FLAG\_FIND\_LF\_ONLY，和/或 FLAG\_FIND\_NL\_OTHERS 結合使用。 |
| FLAG\_FIND\_NEGATIVE | 排除與指定字串符合的行。 |
| FLAG\_FIND\_NL\_OTHERS | 符合沒有換行符號的行。這些行包括檔案的最後一行以及非常長、不含換行符號而繼續到下一行的行。此旗標必須與 FLAG\_FIND\_MATCH\_NL 結合使用。 |
| FLAG\_FIND\_NUMBER\_RANGE | 符合數字範圍。此旗標不能與 FLAG\_FIND\_ESCAPE 或 FLAG\_FIND\_REG\_EXP 合用。 |
| FLAG\_FIND\_ONLY\_WORD | 整個單字需符合。 |
| FLAG\_FIND\_REG\_EXP | 使用一個規則運算式。 |
| FLAG\_FIND\_UNBOOKMARKED\_ONLY | 僅符合不是書籤行的行。此旗標不能與 FLAG\_FIND\_BOOKMARKED\_ONLY 合用。 |
| FLAG\_FIND\_WHOLE\_STRING | 符合整個字串。 |
| FLAG\_FILTER\_BEGIN | 指定一個開始篩選。此旗標不能與 FLAG\_FILTER\_END 合用。支援 20.1 或之後的版本。 |
| FLAG\_FILTER\_END | 指定一個結束篩選。此旗標不能與 FLAG\_FILTER\_BEGIN 合用。支援 20.1 或之後的版本。 |

`pxBegin`

指定指標指向整數來檢索在每一行中要搜尋的文字的第一個字元的索引（用邏輯字元數），從零開始。如果搜尋的是行的最後幾個字元，這個值是 -1，字元數則以 `pxEnd` 檢索。

`pxEnd`

指定指標指向整數來檢索在每一行中要搜尋的文字之後的字元的索引（用邏輯字元數），從零開始。如果搜尋的是行中所有剩下的文字，這個值是 -1。

## 返回值

如果 iFilter 是 0 或更大的數字並且訊息成功，返回值為 TRUE。如果 iFilter 是 -1，返回值是篩選器的數目。這個數目包括未套用的篩選器，例如在中止篩選後，字串仍留在篩選工具列中的篩選器。如果篩選工具列尚未建立，返回值為 0。

## 範例

以下範例會顯示目前篩選的字串。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str = L"Filter:\n";
	const int nFilters = Editor_GetFilter( hwndView, -1, NULL, 0, NULL, NULL, NULL, NULL );
	for( int i = 0; i < nFilters; i++ ){
		WCHAR sz[1024] = { 0 };
		int iColumn = -1;
		DWORD64 nFlags = 0;
		INT_PTR xBegin = 0, xEnd = 0;
		Editor_GetFilter( hwndView, i, sz, _countof( sz ), &iColumn, &nFlags, &xBegin, &xEnd );
		str += sz;
		str += L"\n";
	}
	MessageBoxW( hwndView, str.c_str(), L"My Plug-in", MB_OK );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor Professional Version 16.0 或之後的版本。
