# Editor\_SplitColumn

分割目前的 CSV 文件的指定欄。您能直接用該內嵌函式或明確地傳送 [EE\_SPLIT\_COLUMN](../message/ee_split_column) 訊息。

```cpp
HRESULT Editor_SplitColumn( HWND hwnd, UINT nType, UINT nFlags, int* anColumns, int nNumOfColumns, int nLimit, LPCWSTR pszSeparator, LPCWSTR pszLocale );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nType`

您可以指定以下值之一。

| 值 | 含義 |
| --- | --- |
| COLUMN\_SPLIT\_TO\_COLUMNS | 按分隔符號分割指定的欄並將其放到右邊的欄中。 |
| COLUMN\_SPLIT\_TO\_LINES | 按分隔符號分割指定的欄並將其放到下方的行中。 |
| COLUMN\_SPLIT\_TO\_NONE | 不分割但按分隔符號在指定欄中排序或刪除重複字串。必須在 `nFlags` 中指定 SORT\_ENABLED 或 SORT\_DELETE\_DUPLICATE。否則，不會有任何變更。支援 20.2 或之後的版本。 |

`nFlags`

您可以指定以下值的組合。必須指定 SORT\_ENABLED 來對分割字串進行排序，並與其他旗標結合以指定排序行為。必須指定 SORT\_DELETE\_DUPLICATE 才能刪除重複的分割字串。

| 值 | 含義 |
| --- | --- |
| NORM\_IGNORECASE | 忽略大小寫。 |
| NORM\_IGNOREKANATYPE | 平假名和片假名字元相等。 |
| NORM\_IGNORENONSPACE | 忽略非空格字元。 |
| NORM\_IGNORESYMBOLS | 忽略符號。 |
| NORM\_IGNOREWIDTH | 忽略半形和全形字元之間的差異。 |
| SORT\_ASCEND | 按升序排序。如果未指定此旗標，則按降序排序。 |
| SORT\_BINARY\_COMPARISON | 用快速二進位排序算法進行排序。地區設定資訊會被忽略。 |
| SORT\_DATE | 對日期和時間進行排序。 |
| SORT\_DELETE\_DUPLICATE | 刪除重複的分割字串。 |
| SORT\_DIGITSASNUMBERS | 即使按字母順序排序，數字也會按數字大小進行排序。 |
| SORT\_ENABLED | 排序分割字串。 |
| SORT\_IGNORE\_PREFIX | 使用按數字升序或降序排序命令時，將忽略開頭非數字字元。 |
| SORT\_IPV4 | 對 IPv4 位址進行排序。 |
| SORT\_IPV6 | 對 IPv6 位址進行排序。 |
| SORT\_LENGTH | 按字元數對字串排序。 |
| SORT\_LENGTH\_VIEW | 使用按文字長度從短到長或從長到短排序命令時，全形字元被視為2個字元。 |
| SORT\_NUM | 對數字進行排序。 |
| SORT\_GROUP\_IDENTICAL | 按出現次數排序時，將相同的字串分為一組。必須與 SORT\_OCCURRENCE 一起指定。 |
| SORT\_OCCURRENCE | 按出現次數排序。 |
| SORT\_RANDOM | 隨機排序。 |
| SORT\_REVERSE | 反向排序。 |
| SORT\_STABLE | 使用穩定排序來維持相同記錄的相對順序。穩定排序的速度會較慢。 |
| SORT\_STRINGSORT | 標點符號被視為與符號相同。 |
| SORT\_TEXT | 對文字進行排序。 |
| SORT\_WORDS | 按字數對字串進行排序。 |
| SPLIT\_DONT\_DISCARD\_EXTRA | 當 `nLimit` 不為 0 時，不丟棄多餘的分割字串。支援 22.1 或之後的版本。 |

`anColumns`

指定以遞增順序包含從 0 開始的欄的索引的整數陣列。

`nNumOfColumns`

指定在 `anColumns` 中指定的欄數。

`nLimit`

指定每個儲存格的最大分割數。如果指定 0，則不限制分割數。

`pszSeparator`

當分割欄時，指定一個字串為分隔符號。此字串不能為空。

`pszLocale`

指定用於排序的地區設定資訊。 如果為空，則使用「自訂」對話方塊中指定的地區設定。

## 返回值

如果失敗，返回值為負。

在快速檢視模式中，除非已啟用編輯，否則返回值為 E\_NOTIMPL。

## 範例

以下範例會在空格處將 CSV 文件的第一欄分割為多個欄。欄的編號從 0 開始。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	int aColumns[] = { 0 };
	Editor_SplitColumn( hwndView, COLUMN_SPLIT_TO_COLUMNS, 0, aColumns, _countof( aColumns ), 0, L" ", L"" );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor Professional 19.9 或之後的版本。
