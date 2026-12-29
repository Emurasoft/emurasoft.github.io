# Editor\_Filter

用指定的字串以及設定來篩選文件。您能用這個內嵌函式或明確地傳送 [EE\_FILTER](../message/ee_filter) 訊息。

```cpp
int Editor_Filter( HWND hwnd, LPCWSTR szFilter, int iColumn, UINT64 nFlags,
INT_PTR xBegin, INT_PTR xEnd, int nVisibleLinesAbove = -1, int nVisibleLinesBelow = -1 );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`szFilter`

指定一個要搜尋的字串。

`iColumn`

指定您想要搜尋的文字的欄索引，從零開始。如果您想要搜尋整行，請指定 -1。如果您想要用字元數將文字的開始和結束位置指定為 `xBegin` 和 `xEnd`，請指定 -2。

`nFlags`

從如下值中指定一個組合。

| 值 | 含義 |
| --- | --- |
| FLAG\_FIND\_BOOKMARKED\_ONLY | 僅符合書籤行。此旗標不能與 FLAG\_FIND\_UNBOOKMARKED\_ONLY 合用。 |
| FLAG\_FIND\_CASE | 大小寫需符合。 |
| FLAG\_FIND\_CONTINUE | 指定下次呼叫的 EE\_FILTER 訊息不清除篩選記錄。此篩選在呼叫這個訊息後不會馬上應用。當您想要進行多個級別的篩選時，可以使用這個旗標。它與 FLAG\_FIND\_KEEP\_PREVIOUS 旗標類似，但由於實際的篩選不會在每次呼叫訊息時被應用，有多個篩選級別時，這個方法的速度更快。 |
| FLAG\_FIND\_CR\_LF | 符合換行符為 CR 和 LF 的行。此旗標必須與 FLAG\_FIND\_MATCH\_NL 合用。 |
| FLAG\_FIND\_CR\_ONLY | 符合換行符為僅 CR 的行。此旗標必須與 FLAG\_FIND\_MATCH\_NL 合用。 |
| FLAG\_FIND\_ESCAPE | 使用逸出序列。 |
| FLAG\_FIND\_FUZZY | 使用模糊比對。支援 22.0 或之後的版本。 |
| FLAG\_FIND\_KEEP\_PREVIOUS | 指定 EE\_FILTER 訊息不會在應用新篩選前清除已存在的篩選記錄。您可以在您要進行多個級別的篩選時，使用這個旗標。 |
| FLAG\_FIND\_LOGICAL\_OR | 在多個篩選級別的情況下，對前一個級別指定邏輯或 (logical OR)。支援 15.0 或之後的版本。 |
| FLAG\_FIND\_LF\_ONLY | 符合換行符為僅 LF 的行。此旗標必須與 FLAG\_FIND\_MATCH\_NL 合用。 |
| FLAG\_FIND\_LINK\_FILE | 指定 `szFilter` 是連結檔案的檔案路徑，該連結檔案包含多個由換行符分隔的搜尋字串。如果一行中包含 Tab，則搜尋字串是第一個不包含 Tab的字串。 `szFilter` 可以是相對於 EmEditor 安裝路徑的路徑。它可以包含環境變數，例如 %USERPROFILE%。支援 21.6 或之後的版本。 |
| FLAG\_FIND\_MATCH\_NL | 符合指定的換行符。此旗標應與 FLAG\_FIND\_CR\_LF，FLAG\_FIND\_CR\_ONLY，FLAG\_FIND\_LF\_ONLY，和/或 FLAG\_FIND\_NL\_OTHERS 合用。 |
| FLAG\_FIND\_NEGATIVE | 排除與指定字串符合的行。 |
| FLAG\_FIND\_NL\_OTHERS | 符合沒有換行符的行。這些行包括檔案的最後一行以及非常長、不含換行符而繼續到下一行的行。此旗標必須與 FLAG\_FIND\_MATCH\_NL 合用。 |
| FLAG\_FIND\_NUMBER\_RANGE | 符合數字範圍。此旗標不能與 FLAG\_FIND\_ESCAPE 或 FLAG\_FIND\_REG\_EXP 合用。 |
| FLAG\_FIND\_ONLY\_WORD | 整個單字需符合。 |
| FLAG\_FIND\_REG\_EXP | 使用一個規則運算式。 |
| FLAG\_FIND\_REMOVE\_LAST | 刪除前一次新增的篩選級別。支援 14.8 或之後的版本。 |
| FLAG\_FIND\_UNBOOKMARKED\_ONLY | 僅符合未標記書籤的行。此旗標不能與 FLAG\_FIND\_BOOKMARKED\_ONLY 合用。 |
| FLAG\_FIND\_WHOLE\_STRING | 符合整個字串。 |
| FLAG\_FILTER\_BEGIN | 指定一個開始篩選。此旗標不能與 FLAG\_FILTER\_END 合用。支援 20.1 或之後的版本。 |
| FLAG\_FILTER\_END | 指定一個結束篩選。此旗標不能與 FLAG\_FILTER\_BEGIN 合用。支援 20.1 或之後的版本。 |

`xBegin`

指定您想要在每一行中搜尋的文字的第一個字元的索引（用邏輯字元數），從零開始；如果您想要搜尋行的最後幾個字元，請指定 -1，並以 `xEnd` 指定字元數。要使此參數有效，`iColumn` 值必須是 -2。

`xEnd`

指定您想要在每一行中搜尋的文字之後的字元的索引（用邏輯字元數），從零開始；如果您想要搜尋行中所有剩下的文字，請指定 -1。要使此參數有效，`iColumn` 值必須是 -2。

`nVisibleLinesAbove`

指定在每個符合的行上方顯示的行數，範圍為 0 到 20。如果指定 -1 或省略此參數，則不變更目前的設定。

`nVisibleLinesBelow`

指定在每個符合的行下方顯示的行數，範圍為 0 到 20。如果指定 -1 或省略此參數，則不變更目前的設定。

## 返回值

返回值是與篩選相符合的行數。如果沒有剩下任何篩選，例如指定字串是一個空字串，且 FLAG\_FIND\_BOOKMARKED\_ONLY、FLAG\_FIND\_UNBOOKMARKED\_ONLY、FLAG\_FIND\_MATCH\_NL 和 FLAG\_FIND\_WHOLE\_STRING 都沒有被指定，那麼返回值是 -1。如果發生錯誤，例如規則運算式的語法錯誤，返回值也是 -1。如果指定的是 FLAG\_FIND\_CONTINUE，那返回值是 0。

## 範例

以下範例只會顯示包含 `error` 的行，並在再次執行外掛程式時顯示所有行。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const int nFilters = Editor_GetFilter( hwndView, -1, NULL, 0, NULL, NULL, NULL, NULL );
	if( nFilters > 0 ){
		Editor_Filter( hwndView, L"", -1, 0, 0, 0 );   // 清除篩選
		return;
	}
	const int nLines = Editor_Filter( hwndView, L"error", -1, 0, 0, 0 );
	WCHAR sz[80];
	swprintf_s( sz, L"%d lines", nLines );
	Editor_SetStatusW( hwndView, sz );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor Professional 14.7 或之後的版本。
