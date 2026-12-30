# EE\_INFO

檢索或設定用於 EmEditor 的資訊參數之一的值。您能明確地傳送該訊息或用
[Editor\_Info](../macro/editor_info)， [Editor\_DocInfo](../macro/editor_docinfo)，或 [Editor\_DocInfoEx](../macro/editor_docinfoex) 內嵌函式。

```cpp
EE_INFO
wParam = (WPARAM)(int)nCmd;
lParam = (LPARAM)lParam;
```

或

```cpp
EE_INFO
wParam = MAKEWPARAM(nCmd, iDoc+1);
lParam = (LPARAM)lParam;
```

## 參數

`nCmd`

指定要檢索或設定的參數。這個參數可以是下面表格中所列的值之一。

| nCmd | 含義 | lParam | 返回值 |
| --- | --- | --- | --- |
| EI\_GET\_ENCODE | 檢索要儲存檔案的編碼方式。 | 不使用。 | (int)nCP<br> 編碼方式。 |
| EI\_SET\_ENCODE | 設定一個儲存檔案的編碼方式。在快速檢視模式中沒有作用。 | (UINT)nCP<br> 指定一個以 CODEPAGE\_ 為開始值的編碼方式。 | 不使用。 |
| EI\_GET\_SIGNATURE | 檢索是否要給 Unicode/UTF-8 檔案簽章。 | 不使用。 | (BOOL)bSignature<br> TRUE，簽章。 |
| EI\_SET\_SIGNATURE | 設定是否要給 Unicode/UTF-8 檔案簽章。 | (BOOL)bSignature<br> TRUE，簽章。 | 不使用。 |
| EI\_GET\_FONT\_CHARSET | 檢索一個要顯示的字元集。 | 不使用。 | (int)nCharset<br> 字元集。 |
| EI\_SET\_FONT\_CHARSET | 設定一個要顯示的字元集。 | (int)nCharset<br> 指定一個以 CHARSET\_ 為開始值的字元集。 | 不使用。 |
| EI\_GET\_FONT\_CP | 檢索用於顯示的字型所使用的字碼頁。 | 不使用。 | (UINT)nCP<br> 該字碼頁。 |
| EI\_GET\_INPUT\_CP | 檢索所使用的輸入語言的字碼頁。 | 不使用。 | (UINT)nCP<br> 該字碼頁。 |
| EI\_GET\_SHOW\_TAG | 檢索是否顯示被醒目提示的標籤。 | 不使用。 | (BOOL)bShowTag<br> TRUE 表示醒目提示標籤。 |
| EI\_SET\_SHOW\_TAG | 設定是否顯示被醒目提示的標籤。 | (BOOL)bShowTag<br> TRUE 表示醒目提示標籤。 | 不使用。 |
| EI\_GET\_FILE\_NAMEA | 用位元組檢索目前的開啟的檔案名。 | (LPSTR)szFileName<br> 指定一個指標指向緩衝區來檢索檔案名。緩衝區必須是 MAX\_PATH 字元長度，包括終止空字元。 | 不使用。 |
| EI\_GET\_FILE\_NAME\_EX | 用 Unicode 檢索目前開啟的檔案名。支援 20.6 或之後的版本。 | (STRING\_BUF\*)pStringBuf<br> 指定一個指標指向檢索檔案名的 [STRING\_BUF](../structure/string_buf) 結構。 | 不使用。 |
| EI\_GET\_FILE\_NAMEW | 檢索目前的開啟的檔案名，用 Unicode 表示。如果路徑達到或超過 MAX\_PATH 個字元，則結果為空字串。對於長路徑，請使用 EI\_GET\_FILE\_NAME\_EX。 | (LPWSTR)szFileName<br> 指定一個指標指向緩衝區來檢索檔案名。緩衝區必須是 MAX\_PATH 字元長度，包括終止空字元。 | 不使用。 |
| EI\_SET\_FILE\_NAMEW | 重新命名文件的檔案。EmEditor 會以新名稱儲存文件，包括未儲存的變更，並刪除舊檔案。如果文件未命名，則只變更其名稱而不儲存檔案。支援 21.6 或之後的版本。 | (LPCWSTR)pszName<br> 指定新檔案的完整路徑。 | (HRESULT)hr<br>如果失敗則返回負值。 |
| EI\_IS\_PROPORTIONAL\_FONT | 檢索顯示字型是否為比例字型。 | 不使用。 | (BOOL)bProportionalFont |
| EI\_GET\_NEXT\_BOOKMARK | 尋找下一個書籤位置。 | (INT\_PTR)yLine<br> 指定一個邏輯行，從零開始。搜尋會從這一行的下一行開始。-1 會從文件開始處搜尋。 | (INT\_PTR)yLine<br> 返回找到的邏輯行。如果沒有找到，返回 -1。 |
| EI\_GET\_HILITE\_FIND | 檢索被搜尋的字串是否被醒目提示。 | 不使用。 | (BOOL)bShowFindHilite |
| EI\_SET\_HILITE\_FIND | 設定被搜尋的字串是否被醒目提示。在快速檢視模式中，TRUE 沒有作用。 | (BOOL)bShowFindHilite | 不使用。 |
| EI\_GET\_APP\_VERSIONA | 檢索版本名稱為一個 ANSI 字串。 | (LPSTR)szVersionName<br> 指定一個指標指向一個緩衝區來檢索版本字串。緩衝區必須是 MAX\_PATH 字元長度包括終止空字元。 | 不使用。 |
| EI\_GET\_APP\_VERSIONW | 檢索版本名稱為一個 Unicode 字串。 | (LPWSTR)szVersionName<br> 指定一個指標指向一個緩衝區來檢索版本字串。緩衝區必須是 MAX\_PATH 字元長度，包括終止空字元。 | 不使用。 |
| EI\_GET\_READ\_ONLY | 檢索文件是否為唯讀模式。 | 不使用。 | (BOOL)bReadOnly |
| EI\_IS\_WINDOW\_COMBINED | 檢索視窗是否被合併。 | 不使用。 | (BOOL)bCombined |
| EI\_WINDOW\_COMBINE | 設定視窗是否被合併。 | (BOOL)bCombined<br> 如果是 TRUE，則合併視窗；如果是 FALSE，則分隔視窗。 | 不使用。 |
| EI\_IS\_UNDO\_COMBINED | 檢索一個被插入的字串是否能作為一個整體復原。 | 不使用。 | (BOOL)bCombined |
| EI\_GET\_DOC\_COUNT | 檢索在目前的框架視窗中開啟文件的數目 (僅適用於 EmEditor 5.00 或之後的版本)。 | (int)nFlag<br> FLAG\_TAB\_INDEX (0) 計算索引標籤數，FLAG\_REAL\_DOC\_INDEX (1) 計算分割視窗中唯一的個別文件數。 | (int)nCount<br> 返回開啟文件數，如果 nFlag 無效，則返回 0。 |
| EI\_INDEX\_TO\_DOC | 把一個文件索引轉換為文件控制代碼(僅適用於 EmEditor 5.00 或之後的版本)。 | 指定從零開始的文件索引。 | (HEEDOC)hDoc<br> 返回文件的控制代碼；如果沒有這樣的文件，則返回 NULL。如果該索引標籤在分割視窗中有兩個文件，即使另一個文件是使用中的文件，也會返回第一個文件。 |
| EI\_DOC\_TO\_INDEX | 把一個文件控制代碼轉換為文件索引。 | 指定文件的控制代碼。 | (int)nIndex<br> 返回從零開始的文件索引；如果文件不在此框架視窗中，則返回 -1。 |
| EI\_ZORDER\_TO\_DOC | 把一個文件的疊置順序 (z-order) 轉換為一個文件控制代碼。 | 指定從零開始的文件疊置順序。 | (HEEDOC)hDoc<br> 返回文件的控制代碼；如果沒有這樣的文件，則返回 NULL。如果該索引標籤在分割視窗中有兩個文件，即使另一個文件是使用中的文件，也會返回第一個文件。 |
| EI\_DOC\_TO\_ZORDER | 把一個文件控制代碼轉換為一個文件的疊置順序 (z-order)。 | 指定該文件的控制代碼。該文件必須已在此框架視窗中開啟。 | (int)nZOrder<br> 返回從零開始的文件疊置順序。 |
| EI\_GET\_ACTIVE\_INDEX | 檢索使用中的文件的索引。 | (int)nFlag<br> FLAG\_TAB\_INDEX (0) 檢索索引標籤索引，FLAG\_REAL\_DOC\_INDEX (1) 檢索在分割視窗中唯一的個別文件之間的索引。 | (int)nIndex<br> 返回從零開始的文件索引。 |
| EI\_SET\_ACTIVE\_INDEX | 啟用由 iDoc 指定的文件。請與 [Editor\_DocInfo](../macro/editor_docinfo) 一起使用。 | 不使用。 | (BOOL)bSuccess<br> 如果成功，返回 TRUE；如果不成功，返回 FALSE。 |
| EI\_GET\_FULL\_TITLEA | 以 ANSI 字串檢索文件的完整標題。如果文件已修改，標題會包含星號 (\*)。 | (LPSTR)szTitle<br> 指定要檢索字串的緩衝區。緩衝區必須是 MAX\_PATH 字元長度，包括終止空字元。 | 不使用。 |
| EI\_GET\_FULL\_TITLEW | 以 Unicode 字串檢索文件的完整標題。如果文件已修改，標題會包含星號 (\*)。 | (LPWSTR)szTitle<br> 指定要檢索字串的緩衝區。緩衝區必須是 MAX\_PATH 字元長度，包括終止空字元。 | 不使用。 |
| EI\_GET\_SHORT\_TITLEA | 以 ANSI 字串檢索文件的簡略標題。如果文件已修改，標題會包含星號 (\*)。 | (LPSTR)szTitle<br> 指定要檢索字串的緩衝區。緩衝區必須是 MAX\_PATH 字元長度，包括終止空字元。 | 不使用。 |
| EI\_GET\_SHORT\_TITLEW | 以 Unicode 字串檢索文件的簡略標題。如果文件已修改，標題會包含星號 (\*)。 | (LPWSTR)szTitle<br> 指定要檢索字串的緩衝區。緩衝區必須是 MAX\_PATH 字元長度，包括終止空字元。 | 不使用。 |
| EI\_GET\_SAVE\_AS\_TITLEA | 以 ANSI 字串檢索文件的完整路徑。如果文件未命名，則檢索其名稱，例如「未命名-1」。若要檢查文件是否未命名，請使用 EI\_GET\_UNTITLED。 | (LPSTR)szTitle<br> 指定要檢索字串的緩衝區。緩衝區必須是 MAX\_PATH 字元長度，包括終止空字元。 | 不使用。 |
| EI\_GET\_SAVE\_AS\_TITLEW | 以 Unicode 字串檢索文件的完整路徑。如果文件未命名，則檢索其名稱，例如「未命名-1」。若要檢查文件是否未命名，請使用 EI\_GET\_UNTITLED。 | (LPWSTR)szTitle<br> 指定要檢索字串的緩衝區。緩衝區必須是 MAX\_PATH 字元長度，包括終止空字元。 | 不使用。 |
| EI\_MOVE\_ORDER | 移動由 iDoc 指定的文件的索引標籤。 | 指定目標索引標籤的索引，從零開始。 | 不使用。 |
| EI\_CLOSE\_DOC | 關閉文件。如果文件已修改，EmEditor 會詢問使用者是否要儲存。如果該索引標籤在分割視窗中有兩個文件，兩個文件都會關閉。如果是最後一個文件，視窗也會關閉。 | 不使用。 | (BOOL)bSuccess<br> 如果成功，返回 TRUE；如果不成功或被取消，返回 FALSE。 |
| EI\_SAVE\_DOC | 如果文件已修改且不是唯讀，則儲存文件。如果文件未命名，會出現 **另存新檔** 對話方塊。 | 不使用。 | 不使用。 |
| EI\_GET\_CURRENT\_FOLDER | 檢索使用中的文件的資料夾。如果文件未命名，則檢索組態的初始資料夾，如果沒有初始資料夾，則檢索空字串。支援 7.00 或之後的版本。 | (LPWSTR)szDir<br> 指定要檢索字串的緩衝區。緩衝區必須是 MAX\_PATH 字元長度，包括終止空字元。 | 不使用。 |
| EI\_IS\_LARGE\_DOC | 檢索文件是否以磁碟式模式開啟。在此模式下，EmEditor 會將文字保留在磁碟上，以減少記憶體使用量。支援 7.00 或之後的版本。 | 不使用。 | (BOOL)bLarge<br> 如果文件以磁碟式模式開啟，則返回 TRUE，否則返回 FALSE。 |
| EI\_USE\_INI | 檢索是否用 INI 檔案，而不是登錄。支援 8.00 或之後的版本。 | 不使用。 | (BOOL)bIni<br> 如果用 INI 檔案，返回 TRUE；如果用登錄，返回 FALSE。 |
| EI\_GET\_LANGUAGE | 檢索目前的為使用者介面選取的語言。支援 8.00 或之後的版本。 | (LPWSTR)szFolder<br> 指定要檢索語言資料夾完整路徑的緩衝區。緩衝區必須是 MAX\_PATH 字元長度，包括終止空字元。如果您只需要語言 ID，請指定 NULL。 | (UINT)nLangID<br> 返回目前的被選取的語言 ID。 |
| EI\_COMBINE\_HISTORY | 將後續的所有變更合併為一個復原項目，直到指定 FALSE 為止。請在第一次變更之前指定 TRUE，並在最後一次變更之後指定 FALSE。支援 9.00 或之後的版本。 | (BOOL)bCombine<br> 開始時為 TRUE，結束時為 FALSE。 | 不使用。 |
| EI\_GET\_BAR\_TEXT\_COLOR | 檢索自訂列的文字顏色。支援 9.00 或之後的版本。 | 不使用。 | (COLORREF)clrText<br> 返回文字顏色的 RGB 值。 |
| EI\_GET\_BAR\_BACK\_COLOR | 檢索自訂列的背景顏色。支援 9.00 或之後的版本。 | 不使用。 | (COLORREF)clrBack<br> 返回背景顏色的 RGB 值。 |
| EI\_GET\_RETURN\_TYPE | 檢索指定行的換行方式。如果指定的行是文件的最後一行，並且沒有換行，那就檢索前一行的換行方式。支援 9.00 或之後的版本。 | (UINT\_PTR)yLogicalLine<br> 指定邏輯行的索引。 | (int)nReturnType<br> 返回 RETURN\_METHOD\_BOTH，RETURN\_METHOD\_CR\_ONLY，或 RETURN\_METHOD\_LF\_ONLY。如果該行是延續到下一行的很長的行，則返回 3；如果該行不存在，則返回 0。 |
| EI\_GET\_ACTIVE\_DOC | 檢索使用中的文件的控制代碼。支援 10.00 或之後的版本。 | 不使用。 | (HEEDOC)hDoc<br> 返回該文件的控制代碼。 |
| EI\_SET\_ACTIVE\_DOC | 啟用一個文件。支援 10.00 或之後的版本。 | (HEEDOC)hDoc<br>指定要被啟用文件的控制代碼。 | (BOOL)bSuccess<br> 如果成功，返回 TRUE；如果不成功，返回 FALSE。 |
| EI\_GET\_SYNC\_SESSION | 如果文件處於比較或同步捲動模式，檢索文件的工作階段 ID。支援 10.00 或之後的版本。 | 不使用。 | (int)nSessionID<br> 如果文件處於比較或同步捲動模式，返回工作階段 ID。如果文件是標準模式，返回 0。 |
| EI\_GET\_LOC\_DLL\_INSTANCE | 檢索本地化資源 DLL 執行個體的控制代碼。支援 10.00 或之後的版本。 | 不使用。 | (HINSTANCE)hinstLoc<br> 返回本地化資源 DLL 執行個體的控制代碼。 |
| EI\_GET\_RES\_DLL\_INSTANCE | 檢索資源 DLL 執行個體的控制代碼。支援 12.00 或之後的版本。 | 不使用。 | (HINSTANCE)hinstRes<br> 返回資源 DLL 執行個體的控制代碼。 |
| EI\_GET\_CMD\_LIST\_SIZE | 檢索指定多項功能表命令中可用的項目數。支援 13.00 或之後的版本。 | 多項功能表命令 ID 的第一個項目。 | (int)nCount<br>返回可用的項目數。 |
| EI\_GET\_DISCARD\_UNDO | 檢索旗標，該旗標指出 EmEditor 是否丟棄復原資訊來提高取代、插入或刪除的速度。支援 14.4 或之後的版本。 | 不使用。 | (BOOL)bDiscardUndo<br>返回旗標。 |
| EI\_SET\_DISCARD\_UNDO | 設定旗標，該旗標指出 EmEditor 是否丟棄復原資訊來提高取代、插入或刪除的速度。支援 14.4 或之後的版本。 | (BOOL)bDiscardUndo<br>旗標。 | 不使用。 |
| EI\_GET\_HEADING\_LINES | 檢索標題的行數（非捲動區域）。支援 14.6 或之後的版本。 | 不使用。 | (int)nHeadingLines |
| EI\_SET\_HEADING\_LINES | 設定標題的行數（非捲動區域）。支援 14.6 或之後的版本。 | (int)nHeadingLines<br> 0 到 MAX\_COL\_HEADINGS (8)。 | 不使用。 |
| EI\_GET\_NARROWING\_TOP | 檢索僅編輯選定區域的首行（從零開始的邏輯行）。-1 表示未設定僅編輯選定區域。支援 14.6 或之後的版本。 | 不使用。 | (int)nNarrowingTop |
| EI\_SET\_NARROWING\_TOP | 設定僅編輯選定區域的首行（從零開始的邏輯行）。-1 會關閉僅編輯選定區域。在快速檢視模式中沒有作用。支援 14.6 或之後的版本。 | (int)nNarrowingTop | 不使用。 |
| EI\_GET\_NARROWING\_BOTTOM | 檢索僅編輯選定區域的底部。此值是僅編輯選定區域最後一行的下一行（從零開始的邏輯行）。-1 表示未設定僅編輯選定區域。支援 14.6 或之後的版本。 | 不使用。 | (int)nNarrowingBottom |
| EI\_SET\_NARROWING\_BOTTOM | 設定僅編輯選定區域的底部。此值是僅編輯選定區域最後一行的下一行（從零開始的邏輯行）。-1 會關閉僅編輯選定區域。在快速檢視模式中沒有作用。支援 14.6 或之後的版本。 | (int)nNarrowingBottom | 不使用。 |
| EI\_SET\_HILITE\_FILTER | 使用上次使用的尋找資訊設定篩選。僅能用於使用中的文件。 | 不使用。 | 不使用。 |
| EI\_GET\_CSV | 檢索目前的 CSV 模式的索引，如果不是 CSV 模式，則返回 -1。支援 15.2 或之後的版本。 | 不使用。 | (int)iCSV |
| EI\_GET\_PRINT\_PAGES | 檢索目前選擇的印表機的頁數。僅能用於使用中的文件。快速檢視模式不支援。支援 15.4 或之後的版本。 | (BOOL)bSelOnly<br>指定是否僅計算選取區域的頁數。 | (int)nPages |
| EI\_GET\_COMBINE\_HISTORY | 檢索能顯示是否要在復原記錄中把下個變更與上一個變更合併為一個的旗標。 | 不使用。 | (BOOL)bCombine |
| EI\_GET\_CELL\_MODE | 檢索旗標，顯示選取模式是否是儲存格選取模式。支援 15.8 或之後的版本。 | 不使用。 | (BOOL)bCellMode |
| EI\_SET\_CELL\_MODE | 設定旗標，顯示選取模式是否是儲存格選取模式。支援 15.8 或之後的版本。 | (BOOL)bCellMode | 不使用。 |
| EI\_GET\_UNTITLED | 檢索顯示文件是否未命名的旗標。 | 不使用。 | (BOOL)bUntitled |
| EI\_GET\_DPI | 檢索目前的監視器的 DPI 值。 | 不使用。 | (long)nDPI |
| EI\_GET\_FILTER\_VISIBLE\_LINES\_ABOVE | 檢索用篩選器符合的行以上的可見行數。 | 不使用。 | (long)nLines |
| EI\_SET\_FILTER\_VISIBLE\_LINES\_ABOVE | 設定用篩選器符合的行以上的可見行數。這個值也會成為其他文件的預設值，並儲存到設定中。在再次套用篩選之前，螢幕上的行不會改變。 | (long)nLines<br> 0 到 MAX\_FILTER\_VISIBLE\_LINES\_ABOVE (20)。 | 不使用。 |
| EI\_GET\_FILTER\_VISIBLE\_LINES\_BELOW | 檢索用篩選器符合的行以下的可見行數。 | 不使用。 | (long)nLines |
| EI\_SET\_FILTER\_VISIBLE\_LINES\_BELOW | 設定用篩選器符合的行以下的可見行數。這個值也會成為其他文件的預設值，並儲存到設定中。在再次套用篩選之前，螢幕上的行不會改變。 | (long)nLines<br> 0 到 MAX\_FILTER\_VISIBLE\_LINES\_BELOW (20)。 | 不使用。 |
| EI\_GET\_DPI\_OPTIONS | 檢索與螢幕相關的選項。目前只支援 DPI\_OPTIONS\_RESIZE\_WHEN\_DPI\_CHANGED。當設定 DPI\_OPTIONS\_RESIZE\_WHEN\_DPI\_CHANGED 時，EmEditor 會在 DPI 變更時調整視窗的大小。支援 16.3 或之後的版本。 | 不使用。 | (long)nFlags |
| EI\_SET\_DPI\_OPTIONS | 設定與螢幕相關的選項。目前只支援 DPI\_OPTIONS\_RESIZE\_WHEN\_DPI\_CHANGED。當設定 DPI\_OPTIONS\_RESIZE\_WHEN\_DPI\_CHANGED 時，EmEditor 會在 DPI 變更時調整視窗的大小。支援 16.3 或之後的版本。 | (long)nFlags | 不使用。 |
| EI\_GET\_REGISTERED\_NAME | 檢索註冊名稱，顯示在「關於」對話方塊中。 如果產品未註冊，將檢索空字串。支援 17.0 或之後的版本。 | (LPWSTR)szName<br>指定要檢索字串的緩衝區。 緩衝區必須為 MAX\_REG\_NAME 字元長度，包括終止 NULL 字元。 | 不使用。 |
| EI\_VALIDATE\_CSV | 驗證 CSV 文件並輸出錯誤，並可選擇調整分隔符號的位置。在快速檢視模式中不會檢查各行。支援 17.2 或之後的版本。 | (int)nFlags<br>您可以指定 VALIDATE\_ADJUST\_COLUMNS，VALIDATE\_QUIET，VALIDATE\_ADJUST\_VISIBLE\_ONLY，VALIDATE\_DETECT\_NL，VALIDATE\_QUIET\_IF\_NO\_ERROR，VALIDATE\_ADJUST\_ENLARGE\_ONLY，VALIDATE\_DETECT\_CSV，VALIDATE\_ASYNC 和 VALIDATE\_NO\_STATUS\_MSG 的組合。 | (int)nResults<br>返回值是 CSV\_ADJUSTED，CSV\_NL\_EMBEDDED，CSV\_ABORT，CSV\_INVALID\_QUOTES，CSV\_INCONSISTENT\_COLUMNS，CSV\_NOT\_CSV，CSV\_ASYNC\_SUCCESS 和 CSV\_ASYNC\_RUNNING 的組合。返回值為 0 表示沒有錯誤。 |
| EI\_GET\_CLIENT\_RECT\_NO\_BARS | 檢索編輯器檢視的座標，不包括捲軸和迷你地圖佔用的區域。支援 17.2 或之後的版本。 | (RECT\*)pRect | 如果成功，返回 TRUE；如果失敗，返回 FALSE。 |
| EI\_REFRESH\_COMMON\_SETTINGS | 載入共用設定並重新整理 EmEditor 視窗。 | 不使用。 | 不使用。 |
| EI\_GET\_NEWLINE\_CODE | 檢索文件中使用的換行字元碼。 | 不使用。 | 返回 FLAG\_CR\_AND\_LF，FLAG\_CR\_ONLY，FLAG\_LF\_ONLY，或 FLAG\_NEWLINE\_MIXED。在快速檢視模式中，在 EmEditor 讀取整個檔案之前，會返回 FLAG\_ABORT。 |
| EI\_GET\_MEMORY\_SIZE | 檢索文件中使用的記憶體大小。可以在 **自訂** 對話方塊的 [**進階** 頁面](../../dlg/customize/advanced/index) 上的 **記憶體大小** 文字方塊中指定預設值。 | 不使用。 | (long)nBits<br>以 2 的冪的指數返回記憶體大小。例如，27 表示 128 MB (2 的 27 次方位元組)。 |
| EI\_SET\_MEMORY\_SIZE | 設定文件中使用的記憶體大小。可以在 **自訂** 對話方塊的 [**進階** 頁面](../../dlg/customize/advanced/index) 上的 **記憶體大小** 文字方塊中指定預設值。 | (long)nBits<br>以 2 的冪的指數指定所需的記憶體大小。例如，27 表示 128 MB。 | 以 2 的冪的指數返回新的記憶體大小。如果文件已經使用大於指定大小的記憶體大小，則此值可能會大於指定的大小。 |
| EI\_GET\_BOOKMARK\_COUNT | 檢索文件中的書籤數。 | 不使用。 | 返回文件中的書籤數。 |
| EI\_SYNC\_NOW | 觸發 EmEditor 立即同步。 | (UINT)nFlags<br>您可以指定 SYNC\_FLAG\_SEND，SYNC\_FLAG\_RECEIVE，SYNC\_FLAG\_FORCE，和 SYNC\_FLAG\_REFRESH\_UI 的組合。 | 不使用。 |
| EI\_GET\_CHAR\_TYPE | 檢索字元類型。支援 19.1 或之後的版本。 | (LPCWSTR)pch | 返回字元類型。它可以是下列類型之一：<br>CHAR\_NULL，CHAR\_SPACE，CHAR\_MARK，CHAR\_ALPHANUMERIC，CHAR\_KANA ，CHAR\_KANA\_MARK ，CHAR\_DB\_SPACE，CHAR\_DB\_MARK，CHAR\_DB\_ALPHANUMERIC，CHAR\_DB\_HIRA，CHAR\_DB\_KATA，CHAR\_DB\_KANJI，CHAR\_DB\_KANA\_MARK，CHAR\_SECOND\_DB，CHAR\_HANGUL，CHAR\_DB\_HANGUL。 |
| EI\_FILE\_POS\_TO\_LOGICAL | 將檔案位置轉換為邏輯位置。支援 20.1 或之後的版本。 | (FILE\_POS\_INFO\*)pFilePosInfo | 不使用。 |
| EI\_LOGICAL\_TO\_FILE\_POS | 將邏輯位置轉換為檔案位置。支援 20.1 或之後的版本。 | (FILE\_POS\_INFO\*)pFilePosInfo | 不使用。 |
| EI\_CELL\_TO\_LOGICAL | 將儲存格位置轉換為邏輯位置。支援 20.1 或之後的版本。 | (CELL\_LOGICAL\_INFO\*)pCellLogicalInfo | 不使用。 |
| EI\_LOGICAL\_TO\_CELL | 將邏輯位置轉換為儲存格位置。支援 20.1 或之後的版本。 | (CELL\_LOGICAL\_INFO\*)pCellLogicalInfo | 不使用。 |
| EI\_IS\_VERY\_DARK | 檢查系統是否支援夜間模式，如果支援，則檢查使用者是否選擇了很暗模式。支援 20.5 或之後的版本。 | 不使用。 | 如果使用者選擇了很暗模式，則返回 TRUE；否則，返回FALSE；如果系統不支援夜間模式，則返回 NOT\_SUPPORTED。 |
| EI\_WM\_INITDIALOG | 在對話方塊程序中的 WM\_INITDIALOG 訊息內部呼叫，以支援很暗模式。支援 20.5 或之後的版本。 | (HWND)hWnd | 不使用。 |
| EI\_WM\_CTLCOLOR | 在對話方塊程序中的 WM\_CTLCOLORDLG，WM\_CTLCOLORSTATIC，WM\_CTLCOLOREDIT，WM\_CTLCOLORBTN，以及 WM\_CTLCOLORLISTBOX 訊息內部呼叫，以支援很暗的模式。支援 20.5 或之後的版本。 | (WPARAM)wParam<br>您可以傳遞 WM\_CTLCOLORxxx 訊息的 wParam。 | 如果選擇了很暗模式，則返回筆刷。您必須將此值傳遞給對話方塊程序的返回值。 |
| EI\_WM\_THEMECHANGED | 在對話方塊程序中的 WM\_THEMECHANGED 訊息內部呼叫，以支援很暗的模式。支援 20.5 或之後的版本。 | (HWND)hWnd | 不使用。 |
| EI\_INIT\_LISTVIEW | 初始化一個清單檢視控制項以支援很暗模式。支援 20.5 或之後的版本。 | (HWND)hWnd | 不使用。 |
| EI\_GET\_VIEW\_FONT | 檢索目前的選擇的編輯器字型的控制代碼。支援 20.7 或之後的版本。 | 不使用。 | (HFONT)hFont |
| EI\_GET\_HIDE\_QUOTES | 檢索一個旗標，該旗標指示在 CSV 儲存格選取模式下是否啟用了「隱藏引號」顯示畫面。支援 20.7 或之後的版本。 | 不使用。 | (BOOL)bHideQuotes |
| EI\_SET\_HIDE\_QUOTES | 設定是否啟用「隱藏引號」顯示畫面。TRUE 也會開啟儲存格選取模式；如果文件不是 CSV 模式，則沒有作用。FALSE 會恢復先前的選取模式。支援 20.7 或之後的版本。 | (BOOL)bHideQuotes | 不使用。 |
| EI\_ENABLE\_WM\_CHAR | 內部使用。支援 20.8 或之後的版本。 | 不使用。 | 內部使用。 |
| EI\_GET\_SYNC | 檢索同步資料夾的路徑。支援 20.9 或之後的版本。 | (LPWSTR)szDir<br>指定用於檢索字串的緩衝區。緩衝區必須是 MAX\_PATH 字元長，包括終止的 NULL 字元。 | 返回 SYNC\_SETTINGS\_SEND、SYNC\_SETTINGS\_RECEIVE 和 SYNC\_VIA\_NETWORK\_FOLDER 的組合。在這台電腦加入同步資料夾之前，不包含 SYNC\_SETTINGS\_SEND。如果未啟用外掛程式的同步、無法存取同步資料夾，或 szDir 為 NULL，則返回 0。 |
| EI\_GET\_SPLIT | 檢索分割狀態。支援 21.4 或之後的版本。 | 不使用。 | 返回以下值之一：SPLIT\_NONE，SPLIT\_HORZ，SPLIT\_VERT，SPLIT\_BOTH，SPLIT\_2\_HORZ，或 SPLIT\_2\_VERT。 |
| EI\_GET\_SUM | 檢索所選內容中包含的數字的總和以及個數。僅能用於使用中的文件。支援 21.5 或之後的版本。 | (SUM\_INFO\*)pSumInfo<br>cbSize 成員必須設定為 sizeof(SUM\_INFO)。 | 如果 cbSize 有效並且有使用中的檢視，則返回 TRUE，否則返回 FALSE。如果無法計算總和，其他成員不會被變更。 |
| EI\_GET\_CONFIG | 檢索選取的組態名稱。支援 21.8 或之後的版本。 | 指定指向緩衝區的指標以檢索組態名稱。緩衝區的長度必須為 MAX\_CONFIG\_NAME 指定的字元，包括終止 NULL 字元。 | 不使用。 |
| EI\_SET\_CONFIG | 變更為指定的組態。支援 21.8 或之後的版本。 | 指定一個組態名稱。 | (BOOL)bSuccess |
| EI\_SAVE\_FILE | 以指定的名稱儲存文件。之後，文件會使用此名稱。若要儲存副本，請使用 [Editor\_DocSaveFileW](../macro/editor_docsavefilew) 並指定 bReplace = FALSE。支援 21.8 或之後的版本。 | (LPCWSTR)pszFileName<br> 指定完整的檔案路徑名稱。如果是 NULL，會顯示 **另存新檔** 對話方塊。 | (BOOL)bSuccess |
| EI\_INDEX\_TO\_DOC\_REAL | 將文件索引轉換為文件控制代碼。與 EI\_INDEX\_TO\_DOC 不同，此命令計算在分割視窗中唯一的單個文件。支援 21.8 或之後的版本。 | 指定從零開始的文件索引。 | (HEEDOC)hDoc<br>返回文件的控制代碼；如果沒有這樣的文件，則返回 NULL。 |
| EI\_DOC\_TO\_INDEX\_REAL | 將文件控制代碼轉換為文件索引。與 EI\_DOC\_TO\_INDEX 不同，此命令計算在分割視窗中唯一的單個文件。支援 21.8 或之後的版本。 | 指定文件的控制代碼。 | (int)nIndex<br>返回從零開始的文件索引；如果文件不在此框架視窗中，則返回 -1。 |
| EI\_GET\_TITLE | 檢索由 EI\_SET\_TITLE 設定的標題。如果沒有設定標題，則檢索空字串。若要檢索 EmEditor 顯示的標題，請使用 EI\_GET\_FULL\_TITLEW 或 EI\_GET\_SHORT\_TITLEW。支援 21.8 或之後的版本。 | (STRING\_BUF\*)pStringBuf<br> 指定指標指向一個檢索標題的 [STRING\_BUF](../structure/string_buf) 結構。如果為 0，返回值是所需的緩衝區大小。 | (size\_t)cch<br>如果 lParam 為 0，返回所需的緩衝區大小 (以字元為單位，包括終止空字元)。否則，不使用。 |
| EI\_SET\_TITLE | 設定目前的文件的標題。標題可能包含由換行符 (\\n) 分隔的長標題和短標題。支援 21.8 或之後的版本。 | (LPCWSTR)pszTitle<br> 指定一個新標題。空字串會恢復平常的標題。請勿指定 NULL。 | (HRESULT)hr<br>如果失敗，則返回負值。 |
| EI\_SET\_WEB | 設定網頁瀏覽器的旗標。支援 23.0 或之後的版本。 | (UINT)nFlags<br> 指定 FLAG\_OPEN\_WEB、FLAG\_CLOSE\_WEB 和 FLAG\_FOCUS\_WEB 的組合。 | 不使用。 |
| EI\_OPEN\_WEB | 開啟指定 URL 的網站。支援 23.0 或之後的版本。 | (LPCWSTR)pszURL<br> 指定一個 URL。 | (BOOL)bSuccess<br> 如果成功，返回 TRUE；如果不成功，返回 FALSE。 |
| EI\_GET\_MARKDOWN\_PREVIEW | 檢索是否設定了 Markdown 設計檢視。支援 24.4 或之後的版本。 | 不使用。 | (BOOL)bMarkdownPreview<br> 如果為 TRUE，則是 Markdown 設計檢視 |
| EI\_SET\_MARKDOWN\_PREVIEW | 設定表示是否使用 Markdown 設計檢視的旗標。這不會開啟或關閉該檢視。支援 24.4 或之後的版本。 | (BOOL)bMarkdownPreview<br> 如果為 TRUE，則是 Markdown 設計檢視 | 不使用。 |
| EI\_IS\_CHATAI\_INSTALLED | 檢索是否安裝了 ChatAI 外掛程式。支援 25.0 或之後的版本。 | 必須為 0。 | (BOOL)bInstalled<br>如果已安裝 ChatAI 外掛程式，則為 TRUE |
| EI\_RESET\_BOOKMARK | 重設文件中指定的書籤或所有開啟的文件中的所有書籤。支援 25.1 或之後的版本。 | (INT\_PTR)y<br> 指定要重設書籤的邏輯行，從零開始。如果為 -1，則重設所有開啟的文件中的所有書籤。 | 不使用。 |
| EI\_BRING\_CUSTOM\_BAR\_TOP | 將指定的自訂列置於頂部。支援 25.1 或之後的版本。 | (HWND)hwndClient<br>指定用戶端視窗 | (int)iCustomBar<br>指定自訂列的位置，如果未找到則為 -1。 |
| EI\_GET\_FAST\_VIEW | 獲取文件是否處於快速檢視模式（僅限 EmEditor Professional 26.3 或更高版本）。支援 26.3 或之後的版本。 | 不使用。 | (BOOL)bFastView<br> 如果文件處於快速檢視模式，則為 TRUE。 |
| EI\_GET\_FAST\_VIEW\_DIFF\_PATH | 檢索檔案的快速檢視模式差異檔路徑（僅限 EmEditor Professional 26.4 或更高版本）。如果找不到該檔案的差異檔，則檢索 **儲存差異** 命令將會儲存差異檔的路徑。支援 26.4 或之後的版本。 | (FAST\_VIEW\_DIFF\_PATH\_INFO\*)pInfo<br> 指定一個指標指向 [FAST\_VIEW\_DIFF\_PATH\_INFO](../structure/fast_view_diff_path_info) 結構。 | (size\_t)cch<br> 路徑的長度（以字元為單位，不包括終止空字元），失敗時為 0。 |
| EI\_GET\_TOOLBAR\_ICON\_STYLE | 檢索工具列的圖示樣式（僅限 EmEditor Professional 26.5 或更高版本）。 | 不使用。 | (int)nStyle<br> 返回 TOOLBAR\_ICON\_STYLE\_CLASSIC (0) 或 TOOLBAR\_ICON\_STYLE\_MODERN (1)。較舊的版本返回 0。 |
| EI\_GET\_TOOLBAR\_TEXT\_COLOR | 檢索工具列的文字顏色，也就是現代樣式圖像的顏色（僅限 EmEditor Professional 26.5 或更高版本）。支援 26.5 或之後的版本。 | 不使用。 | (COLORREF)clrText<br> 返回文字顏色的 RGB 值。 |

`iDoc`

指定目標文件的索引標籤的索引。應當在 wParam 參數的高位字組指定一個從 1 開始的索引。如果該索引標籤在分割視窗中有兩個文件，則以使用中的文件為目標文件。如果 wParam 參數的高位字組指定了 0，那麼目前使用中的文件就會成為目標文件。根據不同的 nCmd，這個參數也有可能不被使用。如果是這個情況，那麼 wParam 的高位字組必須是 0。

`lParam`

取決於指定的參數。

## 返回值

取決於指定的參數。

## 支援版本

支援 EmEditor 3.00 或之後的版本。 然而，iDoc 參數僅在 EmEditor 5.00 或之後的版本上支援。
