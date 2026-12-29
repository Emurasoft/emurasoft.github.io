# Editor\_Compare

比較兩個檔案。您能直接用該內嵌函式或明確地傳送 [EE\_COMPARE](../message/ee_compare) 訊息。

```cpp
int Editor_Compare( HWND hwnd, UINT nFlags, LPCWSTR pszDocument1, LPCWSTR pszDocument2, LPCWSTR pszResultFileName );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nFlags`

指定以下值的組合。

| 值 | 含義 |
| --- | --- |
| COMPARE\_GENERATE\_REPORT | 生成一個報告檔案。必須在 `pszResultFileName` 中指定路徑名稱。如果兩個文件相同，則不會建立報告檔案。 |
| COMPARE\_IGNORE\_CASE | 忽略大小寫。 |
| COMPARE\_IGNORE\_COMMENT | 忽略組態標記為註解的文字。 |
| COMPARE\_IGNORE\_CRLF | 忽略換行符的差異。 |
| COMPARE\_IGNORE\_EMBEDDED\_SPACE | 忽略一行中第一個和最後一個非空格字元之間的空格。 |
| COMPARE\_IGNORE\_ENCODING | 忽略編碼差異。 |
| COMPARE\_IGNORE\_LEAD\_SPACE | 忽略一行中第一個非空格字元之前的空格。 |
| COMPARE\_IGNORE\_TRAIL\_SPACE | 忽略一行中最後一個非空格字元後的空格。 |
| COMPARE\_OPEN\_REPORT | 開啟報告檔案。必須指定 COMPARE\_GENERATE\_REPORT。 |
| COMPARE\_REPORT\_3\_COL | 使用 3 欄格式輸出報告。 |
| COMPARE\_REPORT\_DIFF\_ONLY | 僅報告不相同的行。 |
| COMPARE\_QUALITY\_1 | 搜尋附近行的最快的方法。 |
| COMPARE\_QUALITY\_2 | 較快的方法。 |
| COMPARE\_QUALITY\_3 | 中等速度。 |
| COMPARE\_QUALITY\_4 | 較精確的方法。 |
| COMPARE\_QUALITY\_5 | 搜尋整個檔案最精確的方法（有一定的限制）。 |
| COMPARE\_QUICK | 快速比較，不會醒目提示差異。此旗標不能與除 COMPARE\_QUIET 之外的其他選項結合使用。如果行數不同，返回值為 E\_DIFF。支援 22.2.1 或之後的版本。 |
| COMPARE\_QUIET | 不顯示任何輸出訊息。 |
| COMPARE\_RESET | 重設比較或同步捲動模式並清除比較結果。 |
| COMPARE\_RESET\_AFTER | 重設比較或同步捲動模式並在比較和報告生成後清除比較結果。另外，必須被指定 COMPARE\_GENERATE\_REPORT。 |
| COMPARE\_RESTORE\_POS | 完成後恢復視窗位置。 |
| COMPARE\_SAVE\_OPTIONS | 將指定的選項儲存為比較的預設選項。 |
| COMPARE\_SPLIT\_VERT | 垂直分割視窗以顯示文件。支援 21.7 或之後的版本。 |
| COMPARE\_SPLIT\_VIEW\_ONLY | 在分割視窗中顯示兩個文件，而不醒目提示差異。支援 21.8 或之後的版本。 |
| COMPARE\_SWAP\_FILES | 交換兩個文件的左右位置。 |
| COMPARE\_SWITCH\_NO\_WRAP | 切換到不換行。 |
| COMPARE\_SYNC\_CARET | 同步游標位置。 |
| COMPARE\_SYNC\_SCROLL\_HORZ | 同步水平捲動。 |
| COMPARE\_SYNC\_SCROLL\_ONLY | 顯示比較文件但不用醒目提示顯示差異。 |
| COMPARE\_SYNC\_SCROLL\_VERT | 同步垂直捲動。 |
| COMPARE\_TILE\_HORZ | 水平平鋪檔案。 |
| COMPARE\_TILE\_VERT | 垂直平鋪檔案。 |

`pszDocument1`

指定用於標識第一個文件的字串。該值可以是檔案名，帶完整路徑的檔案名或一個冒號 (:) 後跟目前群組中的文件索引（從 1 開始）。例如，"filename.csv"，"C:\\data\\filename.csv"，或 ":2"。文件必須已開啟。如果 `pszDocument1` 和 `pszDocument2` 都是空字串，則會比較使用中的文件和在它之前最後一個使用中的文件。不能指定 NULL。

`pszDocument2`

指定用於標識第二個文件的字串。該值的格式與 pszDocument1 相同。

`pszResultFileName`

如果在 nFlags 參數中指定了 COMPARE\_GENERATE\_REPORT，EmEditor 會用指定的檔案名儲存比較報告。

## 返回值

返回值可以是以下值之一。 如果發生錯誤，返回值為負值。

| 值 | 含義 |
| --- | --- |
| E\_DOCUMENT\_1\_NOT\_FOUND | 找不到第一個文件。 |
| E\_DOCUMENT\_2\_NOT\_FOUND | 找不到第二個文件。 |
| E\_FAIL | 未指定的錯誤。 |
| E\_NOT\_MDI | 必須啟用索引標籤。 |
| E\_ABORT | 被使用者中止。 |
| E\_INVALIDARG | 旗標的組合無效。 |
| S\_OK | 已重設比較 (COMPARE\_RESET)，或已顯示文件而不進行比較 (COMPARE\_SYNC\_SCROLL\_ONLY 或 COMPARE\_SPLIT\_VIEW\_ONLY)。 |
| S\_DIFF | 兩個文件不相同。 |
| E\_DIFF | 兩個文件不相同。如果指定了 COMPARE\_QUICK 且行數不同，則會返回此負值，而不是 S\_DIFF。 |
| S\_MATCHED | 兩個文件相同。 |
| S\_MATCHED\_IGNORED | 除了被忽略的地方外，兩個文件是相同的。 |

## 範例

以下範例會比較視窗的前兩個文件。必須啟用索引標籤。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT nFlags = COMPARE_TILE_VERT | COMPARE_SYNC_SCROLL_VERT | COMPARE_QUALITY_DEF;
	if( FAILED( Editor_Compare( hwndView, nFlags, L":1", L":2", NULL ) ) ){
		Editor_SetStatusW( hwndView, L"The documents cannot be compared." );
	}
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor Professional v17.7 或之後的版本。
