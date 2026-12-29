# Editor\_ManageDuplicates

刪除重複行或將其設為書籤。您能用這個內嵌函式或明確地傳送 [EE\_MANAGE\_DUPLICATES](../message/ee_manage_duplicates) 訊息。

```cpp
HRESULT Editor_ManageDuplicates( HWND hwnd, UINT nFlags, int nNumOfColumns, int* anColumns, INT_PTR* pnFound, int nNumOfColumnsToCombine = 0, int* anColumnsToCombine = NULL, LPCWSTR pszInsert = NULL, UINT nCombineFlags = 0, LPCWSTR pszLocale = NULL );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nFlags`

指定下列值的組合。

| 值 | 含義 |
| --- | --- |
| MANAGE\_DUPLICATES\_ADJACENT\_ONLY | 僅檢查相鄰兩行。如果文件已經排序，這個旗標很有用。 |
| MANAGE\_DUPLICATES\_BOOKMARK | 把重複行設為書籤。如果沒有指定該旗標，會刪除重複行。 |
| MANAGE\_DUPLICATES\_IGNORE\_CASE | 忽略大小寫。 |
| MANAGE\_DUPLICATES\_IGNORE\_EMPTY\_CELLS | 在 CSV 文件中刪除或設重複行為書籤時，忽略所有空白儲存格。指定多個欄時，指定欄中的所有儲存格都必須為空白才會被忽略。支援 17.6 或之後的版本。 |
| MANAGE\_DUPLICATES\_IGNORE\_EMPTY\_LINES | 在刪除或設重複行為書籤時，忽略空白行。 |
| MANAGE\_DUPLICATES\_INCLUDE\_ALL | 刪除全部的重複行或將其設為書籤。 |
| MANAGE\_DUPLIDATES\_INSPECT\_SEL\_ONLY | 當存在垂直選取或多重選取時，僅檢查選取的字串。此常數在 plugin.h 中拼寫為 MANAGE\_DUPLIDATES。支援 19.0 或之後的版本。 |
| MANAGE\_DUPLICATES\_SELECTION\_ONLY | 僅檢查選取的部分。 |

`nNumOfColumns`

指定在 `anColumns` 欄位中指定的欄數。如果值為 0，會檢查整行。

`anColumns`

指定要檢查重複行的，從 0 開始索引的欄的陣列。 如果 `nNumOfColumns` 參數為 0，則此欄位可以為NULL。

`pnFound`

該函式設定刪除或標為書籤的行的總數 (包括已標為書籤的行)。此參數可以是 NULL。如果函式失敗，變數不會變更。

`nNumOfColumnsToCombine`

指定在 `anColumnsToCombine` 欄位中指定的欄數。

`anColumnsToCombine`

指定要合併的，從 0 開始索引的欄的陣列。如果 `nNumOfColumnsToCombine` 欄位為 0，該欄位可以是 NULL。只有在 `nNumOfColumns` 大於 0 時才會合併欄；否則會忽略 `anColumnsToCombine`、`pszInsert`、`nCombineFlags` 和 `pszLocale`。

`pszInsert`

指定在合併 CSV 文件中垂直相鄰的重複儲存格時要插入的字串。

`nCombineFlags`

您可以指定以下值的組合。必須指定 SORT\_ENABLED 對字串進行排序，並與其他旗標結合以指定排序行為。必須指定 SORT\_DELETE\_DUPLICATE 才能刪除重複的字串。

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
| SORT\_DIGITSASNUMBERS | 即使按字母順序排序，數字也按數字大小進行排序 |
| SORT\_ENABLED | 對字串進行排序。 |
| SORT\_IGNORE\_PREFIX | 使用從小到大排序或從大到小排序命令時，忽略開頭的非數字字元。 |
| SORT\_IPV4 | 對 IPv4 位址進行排序。支援 18.9 或之後的版本。 |
| SORT\_IPV6 | 對 IPv6 位址進行排序。支援 18.9 或之後的版本。 |
| SORT\_LENGTH | 按字元數排序字串。 |
| SORT\_LENGTH\_VIEW | 使用按文字長度從短到長或從長到短排序命令時，全形字元被視為 2 個字元。 |
| SORT\_NUM | 對數字進行排序。 |
| SORT\_GROUP\_IDENTICAL | 當按出現次數排序時，群組相同的字串。一定要與 SORT\_OCCURRENCE 一起指定。支援 19.8 或之後的版本。 |
| SORT\_OCCURRENCE | 按出現次數排序。 |
| SORT\_RANDOM | 隨機排序。 |
| SORT\_REMOVE\_EMPTY | 刪除空字串。支援 20.0 或之後的版本。 |
| SORT\_REVERSE | 反向排序。支援 19.0 或之後的版本。 |
| SORT\_STABLE | 使用穩定排序。穩定排序可以維持記錄的相對順序。穩定排序的速度會較慢。 |
| SORT\_STRINGSORT | 標點符號被視為與符號相同。 |
| SORT\_TEXT | 對文字進行排序。 |
| SORT\_WORDS | 按字數排序字串。 |

`pszLocale`

指定排序的地區設定資訊。如果該值為空或被省略，將使用在自訂對話方塊中「排序」索引標籤上指定的地區設定資訊。

## 返回值

返回 HRESULT 值。0 或正值表示成功，負值表示失敗。如果沒有任何變更 (例如因為文件已套用篩選)，返回值為 S\_FALSE。在快速檢視模式中，如果指定了 MANAGE\_DUPLIDATES\_INSPECT\_SEL\_ONLY，或要刪除行但未啟用編輯，返回值為 E\_NOTIMPL。

## 範例

以下範例會刪除重複行。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	INT_PTR nFound = 0;
	Editor_ManageDuplicates( hwndView, 0, 0, NULL, &nFound );
	WCHAR sz[80];
	swprintf_s( sz, L"%Id lines were deleted.", nFound );
	Editor_SetStatusW( hwndView, sz );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor Professional Version 16.4 或之後的版本。
