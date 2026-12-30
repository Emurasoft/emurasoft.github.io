# Editor\_FindReplace

搜尋或取代一個字串。您能直接用該內嵌函式或明確地傳送 [EE\_FIND\_REPLACE](../message/ee_find_replace) 訊息。

```cpp
HRESULT Editor_FindReplace( HWND hwnd, UINT64 nFlags, LPCWSTR pszFind, LPCWSTR pszReplace, UINT64* pnCount, UINT64* pnMatchedLines );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nFlags`

\[in\] 指定一個下列值的組合。

| 值 | 含義 |
| --- | --- |
| FLAG\_FIND\_AROUND | 移動到文字的開始/結束處。 |
| FLAG\_FIND\_BOL | 規則運算式 ‘^’ 可符合選取部分的開頭。支援 17.4 或之後的版本。 |
| FLAG\_FIND\_BOOKMARK | 在有符合的字串的行上設定書籤。 |
| FLAG\_FIND\_CASE | 區分大小寫。 |
| FLAG\_FIND\_COUNT | 計算符合字串的出現次數。 |
| FLAG\_FIND\_COUNT\_FREQUENCY | 根據擷取結果建立一個常用字串表。必須與 FLAG\_FIND\_EXTRACT 合用，並且必須與 FLAG\_FIND\_LINE\_ONLY 或 FLAG\_FIND\_MATCHED\_ONLY 合用。必須啟用索引標籤。支援 19.5 或之後的版本。 |
| FLAG\_FIND\_EMBEDDED\_NL | 符合 CSV 文件中的內嵌換行符，不符合其他換行符。 |
| FLAG\_FIND\_EOL | 規則運算式 ‘$’ 可符合選取部分的結尾。支援 17.4 或之後的版本。 |
| FLAG\_FIND\_ESCAPE | 使用逸出序列。 |
| FLAG\_FIND\_EXTRACT | 把符合的行擷取到一個新的文件中。 |
| FLAG\_FIND\_FILENAMES\_ONLY | 僅擷取檔案名稱。必須與 FLAG\_FIND\_EXTRACT 合用。不能與 FLAG\_FIND\_LINE\_ONLY 或 FLAG\_FIND\_MATCHED\_ONLY 合用。 |
| FLAG\_FIND\_LINE\_ONLY | 僅擷取包含搜尋字串的整行。此值與 FLAG\_FIND\_OUTPUT\_DISPLAY 相同。必須與 FLAG\_FIND\_EXTRACT 合用。 |
| FLAG\_FIND\_MATCHED\_ONLY | 僅擷取符合的字串。必須與 FLAG\_FIND\_EXTRACT 合用。 |
| FLAG\_FIND\_FUZZY | 使用模糊比對。支援 22.0 或之後的版本。 |
| FLAG\_FIND\_INSERT\_COLUMN | 將符合的字串擷取到 CSV 文件的新欄中。必須選取一個或多個欄。必須與 FLAG\_FIND\_EXTRACT 合用。 |
| FLAG\_FIND\_LINK\_FILE | 指定 `pszFind` 是連結檔案的檔案路徑，該連結檔案包含多個由換行字元分隔的搜尋字串。不能用於取代單一字串。支援 21.6 或之後的版本。 |
| FLAG\_FIND\_LOOKAROUND | 只在選取範圍內進行規則運算式搜尋時用合樣判斷提示。支援 17.4 或之後的版本。 |
| FLAG\_FIND\_NEXT | 從游標處往下搜尋字串。如果沒有設定該旗標，則往上搜尋字串。 |
| FLAG\_FIND\_NO\_OVERLAP | 尋找下一個或上一個符合項時，排除重疊字串。 |
| FLAG\_FIND\_NO\_PROMPT | 即使沒有找到任何字串，也不顯示對話方塊。 |
| FLAG\_FIND\_NUMBER\_RANGE | 符合數字範圍。此旗標不能與FLAG\_FIND\_ESCAPE或FLAG\_FIND\_REG\_EXP組合使用。 |
| FLAG\_FIND\_ONLY\_WORD | 符合整個單字。 |
| FLAG\_FIND\_OPEN\_DOC | 在同一個框架視窗中，搜尋所有開啟的文件。 |
| FLAG\_FIND\_OUTPUT | 將擷取結果顯示為輸出列中的清單。必須與 FLAG\_FIND\_EXTRACT 結合使用。 |
| FLAG\_FIND\_REG\_EXP | 使用規則運算式。 |
| FLAG\_FIND\_REGEX\_BOOST | 把 Boost.Regex 作為規則運算式引擎。 |
| FLAG\_FIND\_REGEX\_ONIGMO | 把 Onigmo 作為規則運算式引擎，Ruby 語法。 |
| FLAG\_FIND\_REGEX\_ONIGMO\_PERL | 使用 Onigmo 作為規則運算式引擎，Perl 語法。支援 24.4 或之後的版本。 |
| FLAG\_FIND\_SAVE\_HISTORY | 為重複搜尋儲存搜尋過的字串。 |
| FLAG\_FIND\_SELECT\_ALL | 選取所有符合的字串。 |
| FLAG\_FIND\_SEPARATE\_CRLF | 區分 CR 和 LF 。 |
| FLAG\_FIND\_SEL\_ONLY | 僅搜尋選取範圍。 |
| FLAG\_REPLACE\_ALL | 取代所有符合結果。 |
| FLAG\_REPLACE\_SEL\_ONLY | 當被用 FLAG\_REPLACE\_ALL 指定時，僅在選取範圍中取代。 |

`pszFind`

\[in\] 指定要搜尋的字串。

`pszReplace`

\[in\] 指定要取代的字串。如果不取代的話，這個值必須是 NULL 。如果指定了 FLAG\_FIND\_EXTRACT，文件不會變更，而會擷取取代後的字串。在這種情況下，此值必須是 NULL 或非空字串；如果不是 NULL，則必須指定 FLAG\_FIND\_REG\_EXP 或 FLAG\_FIND\_NUMBER\_RANGE。

`pnCount`

\[out\] 指定一個指向變數的指標，當 nFlags 包含 FLAG\_FIND\_COUNT、FLAG\_FIND\_BOOKMARK、FLAG\_FIND\_SELECT\_ALL、FLAG\_FIND\_EXTRACT 或 FLAG\_REPLACE\_ALL 時，該變數將接收出現的次數。此參數可以是 NULL。如果函式失敗，變數不會變更。

`pnMatchedLines`

\[out\] 指定一個指向變數的指標，當 nFlags 包含 FLAG\_FIND\_COUNT、FLAG\_FIND\_BOOKMARK、FLAG\_FIND\_SELECT\_ALL、FLAG\_FIND\_EXTRACT 或 FLAG\_REPLACE\_ALL 時，該變數將接收符合的行數。此參數可以是 NULL。如果函式失敗，變數不會變更。

## 返回值

如果找到搜尋字串，返回 S\_OK。如果找不到則返回 S\_FALSE。但是，如果指定了 FLAG\_REPLACE\_ALL、FLAG\_FIND\_COUNT、FLAG\_FIND\_SELECT\_ALL、FLAG\_FIND\_BOOKMARK 或 FLAG\_FIND\_EXTRACT，即使找不到字串也會返回 S\_OK。此時請檢查符合項目的數目。如果發生錯誤，返回值是負數。如果一個使用者取消搜尋，負數值包含 E\_ABORT，如果發生嚴重錯誤，返回 E\_FAIL。如果結構的 `cbSize` 成員無效，或者指定了批次取代而沒有指定 FLAG\_REPLACE\_ALL，也會返回 E\_FAIL。如果指定的旗標不能一起使用，則返回 E\_INVALIDARG。如果指定了 FLAG\_FIND\_SELECT\_ALL 但多重選取已停用，也會返回 E\_INVALIDARG。如果指定了 FLAG\_FIND\_SEL\_ONLY 但沒有選取任何內容，會返回 E\_NO\_SELECTION。在快速檢視模式中，如果指定了取代字串，除非已啟用編輯，否則返回值為 E\_NOTIMPL。如果指定了 FLAG\_FIND\_INSERT\_COLUMN、FLAG\_FIND\_NUMBER\_RANGE、FLAG\_FIND\_FUZZY 或 FLAG\_FIND\_LINK\_FILE，也會返回 E\_NOTIMPL。

## 範例

以下範例會使用規則運算式移除所有行尾的空格和 Tab，並顯示取代的數目。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	UINT64 nCount = 0;
	const HRESULT hr = Editor_FindReplace( hwndView, FLAG_REPLACE_ALL | FLAG_FIND_REG_EXP | FLAG_FIND_NO_PROMPT, L"[ \\t]+$", L"", &nCount, NULL );
	if( FAILED( hr ) )  return;
	WCHAR sz[80];
	swprintf_s( sz, L"%llu lines were changed.", nCount );
	Editor_SetStatusW( hwndView, sz );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 Version 15.7 或之後的版本。
