# Editor\_EditColumn

移動、複製、刪除、合併或選取目前的 CSV 文件中的指定欄。您能直接用該內嵌函式或明確地傳送 [EE\_EDIT\_COLUMN](../message/ee_edit_column) 訊息。

```cpp
HRESULT Editor_EditColumn( HWND hwnd, UINT nFlags, int iColumnFrom1, int iColumnFrom2, int iColumnTo, LPCWSTR pszInsert, UINT nCombineFlags = 0, LPCWSTR pszLocale = NULL );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nFlags`

您可以指定以下值之一。

| 值 | 含義 |
| --- | --- |
| COLUMN\_MOVE | 把從 `iColumnFrom1` 到 `iColumnFrom2` 的欄移動到 `iColumnTo` 的欄之前。 |
| COLUMN\_COPY | 把從 `iColumnFrom1` 到 `iColumnFrom2` 的欄複製到 `iColumnTo` 的欄之前。 |
| COLUMN\_CONCAT | 串連從 `iColumnFrom1` 到 `iColumnFrom2` 的欄，可以選擇使用 `pszInsert` 作為分隔符。 |
| COLUMN\_COALESCE | 用第一個非空值把從 `iColumnFrom1` 到 `iColumnFrom2` 的欄合併為一欄。 |
| COLUMN\_DELETE | 刪除從 `iColumnFrom1` 到 `iColumnFrom2` 的欄。支援 21.0 或之後的版本。 |
| COLUMN\_SELECT | 選取從 `iColumnFrom1` 到 `iColumnFrom2` 的欄。支援 21.0 或之後的版本。 |
| COLUMN\_SELECT\_NO\_HEADINGS | 選取從 `iColumnFrom1` 到 `iColumnFrom2` 的欄，排除標題。支援 21.0 或之後的版本。 |

`iColumnFrom1`

指定要應用此訊息的第一欄。此函式的欄索引從 1 開始。

`iColumnFrom2`

指定要應用此訊息的最後一欄。

`iColumnTo`

如果指定了 COLUMN\_MOVE 或 COLUMN\_COPY，則指定一欄，要移動或複製的欄會放在該欄之前。僅當指定了 COLUMN\_MOVE 或 COLUMN\_COPY 時，才使用此欄位。若要將欄移動或複製到最後一欄之後，請指定欄數 + 1。

`pszInsert`

串連欄時，將一個字串指定為分隔符。僅當指定了 COLUMN\_CONCAT 時，才使用此欄位。

`nCombineFlags`

您可以指定以下值的組合。必須指定 SORT\_ENABLED 對字串進行排序，並與其他旗標結合以指定排序行為。必須指定 SORT\_DELETE\_DUPLICATE 才能刪除重複的字串。只有在 `nFlags` 參數中指定了 COLUMN\_CONCAT 時，才能使用此參數。此參數可以省略。

| 值 | 含義 |
| --- | --- |
| NORM\_IGNORECASE | 忽略大小寫。 |
| NORM\_IGNOREKANATYPE | 平假名和片假名字元作為相同比較。 |
| NORM\_IGNORENONSPACE | 忽略非空格字元。 |
| NORM\_IGNORESYMBOLS | 忽略符號。 |
| NORM\_IGNOREWIDTH | 忽略半形和全形字元之間的差異。 |
| SORT\_ASCEND | 按升序排序。如果未指定此旗標，則按降序排序。 |
| SORT\_BINARY\_COMPARISON | 用忽略地區設定資訊的快速二進位排序算法進行排序。 |
| SORT\_DATE | 對日期和時間進行排序。 |
| SORT\_DELETE\_DUPLICATE | 刪除重複的字串。 |
| SORT\_DIGITSASNUMBERS | 即使按字母順序排序，數字也按數字大小進行排序。 |
| SORT\_ENABLED | 對字串進行排序。 |
| SORT\_IGNORE\_PREFIX | 按數字排序時，忽略開頭的非數字字元。 |
| SORT\_IPV4 | 對 IPv4 位址進行排序。 |
| SORT\_IPV6 | 對 IPv6 位址進行排序。 |
| SORT\_LENGTH | 按字元數對字串進行排序。 |
| SORT\_LENGTH\_VIEW | 按文字長度排序時，全形字元被視為 2 個字元。 |
| SORT\_NUM | 對數字進行排序。 |
| SORT\_GROUP\_IDENTICAL | 按出現次數排序時群組相同的字串。必須用 SORT\_OCCURRENCE 指定。支援 19.8 或之後的版本。 |
| SORT\_OCCURRENCE | 按出現次數排序。 |
| SORT\_RANDOM | 隨機排序。 |
| SORT\_REMOVE\_EMPTY | 刪除空字串。支援 20.0 或之後的版本。 |
| SORT\_REVERSE | 反向排序。 |
| SORT\_STABLE | 使用穩定排序來維持相同記錄的相對順序。穩定排序的速度會較慢。 |
| SORT\_STRINGSORT | 標點符號的處理方式與符號相同。 |
| SORT\_TEXT | 對文字進行排序。 |
| SORT\_WORDS | 按字數排序字串。 |

`pszLocale`

指定用於排序的地區設定。如果此項為空或省略，則使用「自訂」對話方塊中指定的地區設定。

## 返回值

返回值是 HRESULT：如果訊息成功，為 S\_OK (0)，如果欄沒有被移動或複製 (例如 `iColumnTo` 位於範圍內)，為 S\_FALSE (1)，如果失敗，則為錯誤值。

在快速檢視模式中，除非已啟用編輯或該動作是選取欄，否則返回值為 E\_NOTIMPL。

## 範例

以下範例會將 CSV 文件的第三欄移動到第一欄之前。與大多數其他函式不同，欄的編號從 1 開始。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_EditColumn( hwndView, COLUMN_MOVE, 3, 3, 1, NULL );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor Professional 19.7 或之後的版本。
