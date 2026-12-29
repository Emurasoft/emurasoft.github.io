# Compare 方法 (Editor 物件)

比較兩個文件。必須啟用標籤頁，否則會發生錯誤。

### \[JavaScript\]

```javascript
n = editor.Compare( nFlags, strDocument1, strDocument2[, strResultFileName] );
```

### \[VBScript\]

```vbscript
n = editor.Compare( nFlags, strDocument1, strDocument2[, strResultFileName] )
```

## 參數

`nFlags`

您可以指定以下值的組合。

|     |     |
| --- | --- |
| eeCompareGenerateReport | 產生一個報告檔案。必須在 strResultFileName 中指定路徑名。 |
| eeCompareOpenReport | 開啟報告檔案。必須指定 eeCompareGenerateReport。 |
| eeCompareQuality1 | 搜尋附近行的最快的方法。 |
| eeCompareQuality2 | 較快的方法。 |
| eeCompareQuality3 | 中等速度。 |
| eeCompareQuality4 | 較精確的方法。 |
| eeCompareQuality5 | 搜尋整個檔案最精確的方法（有一定的限制）。 |
| eeCompareQuick | 快速比較，不會醒目提示差異。此旗標不能與除 eeCompareQuiet 之外的其他選項結合使用。 |
| eeCompareQuiet | 不顯示任何輸出訊息。 |
| eeCompareReport3Col | 使用 3 欄格式輸出報告。 |
| eeCompareReportDiffOnly | 僅報告不相同的行。 |
| eeCompareReset | 重設比較或同步捲動模式並清除比較結果。 |
| eeCompareResetAfter | 重設比較或同步捲動模式並在比較和報告產生後清除比較結果。另外，必須被指定 eeCompareGenerateReport。 |
| eeCompareRestorePos | 完成後還原視窗位置。 |
| eeCompareSplitVert | 垂直分割視窗以顯示文件。 |
| eeCompareSplitViewOnly | 在一個視窗中並排顯示兩個文件，而不進行比較。 |
| eeCompareSwitchNoWrap | 切換到不換行。 |
| eeCompareSyncCaret | 同步游標位置。 |
| eeCompareSyncScrollHorz | 同步水平捲動。 |
| eeCompareSyncScrollOnly | 顯示比較文件但不用醒目提示差異。 |
| eeCompareSyncScrollVert | 同步垂直捲動。 |
| eeCompareTileHorz | 水平平鋪檔案。 |
| eeCompareTileVert | 垂直平鋪檔案。 |
| eeIgnoreCases | 忽略大小寫。 |
| eeIgnoreComments | 忽略組態標記為註解的文字。 |
| eeIgnoreEmbeddedSpaces | 忽略一行中第一個和最後一個非空格字元之間的空格。 |
| eeIgnoreEncodings | 忽略編碼差異。 |
| eeIgnoreLeadSpaces | 忽略一行中第一個非空格字元之前的空格。 |
| eeIgnoreNewlines | 忽略換行符的差異。 |
| eeIgnoreTrailingSpaces | 忽略一行中最後一個非空格字元後的空格。 |

`strDocument1`

指定用於標識第一個文件的字串。該值可以是檔案名，帶完整路徑的檔案名或一個冒號 (:) 後跟目前群組中的文件索引。 例如，"filename.csv"，"C:\\data\\filename.csv" (在 JavaScript 中是"C:\\\\data\\\\filename.csv")，或 ":2"。如果 strDocument1 和 strDocument2 都為空字串，EmEditor 將選擇最近使用的文件。

`strDocument2`

指定用於標識第二個文件的字串。該值的格式與 strDocument1 相同。

`strResultFileName`

如果指定了此參數和 eeCompareGenerateReport，EmEditor 會儲存比較報告到此路徑，包括名稱。

## 返回值

返回值是以下值之一。

|     |     |
| --- | --- |
| eeDiff | 兩個文件不相同。 |
| eeMatched | 兩個文件相同。 |
| eeMatchedIgnored | 除了被忽略的地方外，兩個文件是相同的。 |

## 備註

如果忽略部分差異（例如指定 eeIgnoreCases），而且只有這類差異，返回值會是 eeMatchedIgnored，而不是 eeMatched。

若要使用返回值，但不顯示 EmEditor 的訊息，請在 `nFlags` 中加上 eeCompareQuiet。

## 範例

### \[JavaScript\]

以下範例會比較群組中的第一個和第二個文件。

```javascript
n = editor.Compare( eeCompareQuality3 | eeCompareTileVert | eeCompareQuiet, ":1", ":2" );
if( n == eeMatched ) {
	alert( "Identical" );
}
```

## 版本

支援 EmEditor Professional v17.7 或之後的版本。
