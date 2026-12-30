# Editor\_Sort

排序文件。您能用這個內嵌函式或明確地傳送 [EE\_SORT](../message/ee_sort) 訊息。

```cpp
HRESULT Editor_Sort( HWND hwnd, UINT nFlags, LPCWSTR pszLocale, int nNumOfColumns, COLUMN_INFO* anColumns, BOOL* pbModified );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nFlags`

指定下列值的組合。

| 值 | 含義 |
| --- | --- |
| NORM\_IGNORECASE | 忽略大小寫。 |
| NORM\_IGNOREKANATYPE | 平假名和片假名字元相等。 |
| NORM\_IGNORENONSPACE | 忽略非空格字元。 |
| NORM\_IGNORESYMBOLS | 忽略符號。 |
| NORM\_IGNOREWIDTH | 忽略半形和全形字元之間的差別。 |
| SORT\_ASCEND | 按升序排序。如果未指定此旗標，則按降序排序。 |
| SORT\_BINARY\_COMPARISON | 用快速二進位比較來排序。將忽略地區設定資訊。 |
| SORT\_COLUMNS | 對欄進行排序。如果未指定，則訊息對行進行排序。支援 22.1 或之後的版本。 |
| SORT\_DATE | 對日期和時間進行排序。 |
| SORT\_DELETE\_DUPLICATE | 如果還指定了 SORT\_COLUMNS，則刪除指定行中具有相同儲存格的欄。 |
| SORT\_DIGITSASNUMBERS | 即使按字母順序排序，數字也會作為序號被排序。 |
| SORT\_DIGIT\_GROUPING | 允許對數字進行數字分位。支援 22.3 或之後的版本。 |
| SORT\_IGNORE\_PREFIX | 當用數字升序或數字降序命令時，排序時前導非數字字元會被忽略。 |
| SORT\_INSPECT\_NOT\_SEL\_ONLY | 即使存在垂直選取或多重選取，也會檢查整行。此值與 SORT\_REMOVE\_EMPTY 相同；指定 SORT\_COLUMNS 時，此值會被視為 SORT\_REMOVE\_EMPTY。支援 19.0 或之後的版本。 |
| SORT\_IPV4 | 對 IPv4 位址進行排序。支援 18.9 或之後的版本。 |
| SORT\_IPV6 | 對 IPv6 位址進行排序。支援 18.9 或之後的版本。 |
| SORT\_LENGTH | 按字元數對字串排序。 |
| SORT\_LENGTH\_VIEW | 當選擇按文字長度排序命令時，全形字元會被視為 2 個字元。 |
| SORT\_MOVE\_CURSOR | 排序時，游標會移動到正確的位置。支援 26.1 或之後的版本。 |
| SORT\_NUM | 對數字進行排序。 |
| SORT\_GROUP\_IDENTICAL | 按出現次數對相同的字串進行群組。必須與 SORT\_OCCURRENCE 一起指定。支援 19.8 或之後的版本。 |
| SORT\_OCCURRENCE | 按出現次數排序。 |
| SORT\_RANDOM | 隨機排序。 |
| SORT\_REMOVE\_EMPTY | 如果還指定了 SORT\_COLUMNS，則刪除指定行中包含空儲存格的欄。此值與 SORT\_INSPECT\_NOT\_SEL\_ONLY 相同。支援 20.0 或之後的版本。在 26.5.3 和更早的版本中，只會刪除第一個包含空儲存格的欄。 |
| SORT\_REVERSE | 反向排序。支援 19.0 或之後的版本。 |
| SORT\_SIMILARITY | 依與目前的行的相似度排序。支援 25.3 或之後的版本。 |
| SORT\_SELECTION\_ONLY | 僅檢查選取部分。 |
| SORT\_STABLE | 使用穩定排序來維護相同記錄的相對順序，但通常較慢。 |
| SORT\_STRINGSORT | 標點符號與其他符號的處理方式相同。 |
| SORT\_TEXT | 對文字進行排序。 |
| SORT\_UNQUOTE\_CELLS | 比較 CSV 文件儲存格中未加引號的字串。例如，當儲存格字串是 _"a""b"_ 時，要比較的實際字串將是 _a"b_。支援 17.6 或之後的版本。 |
| SORT\_WORDS | 按字數對字串排序。 |

如果未指定 SORT\_COLUMNS，則只會從此參數讀取 SORT\_SELECTION\_ONLY 和比較選項（NORM\_IGNORECASE、NORM\_IGNOREKANATYPE、NORM\_IGNORENONSPACE、NORM\_IGNORESYMBOLS、NORM\_IGNOREWIDTH、SORT\_BINARY\_COMPARISON、SORT\_DIGITSASNUMBERS、SORT\_DIGIT\_GROUPING、SORT\_GROUP\_IDENTICAL、SORT\_IGNORE\_PREFIX、SORT\_INSPECT\_NOT\_SEL\_ONLY、SORT\_LENGTH\_VIEW、SORT\_MOVE\_CURSOR、SORT\_STABLE、SORT\_STRINGSORT、SORT\_UNQUOTE\_CELLS），並套用到每一欄。排序類型（SORT\_TEXT、SORT\_NUM、SORT\_DATE、SORT\_LENGTH、SORT\_WORDS、SORT\_OCCURRENCE、SORT\_RANDOM、SORT\_REVERSE、SORT\_SIMILARITY、SORT\_IPV4 或 SORT\_IPV6）、SORT\_ASCEND 和 SORT\_DELETE\_DUPLICATE 必須在每個 [COLUMN\_INFO 結構](../structure/column_info) 的 `nFlags` 成員中指定。如果指定了 SORT\_COLUMNS，`nNumOfColumns` 必須為 1，並且此參數會與 COLUMN\_INFO 結構的 `nFlags` 成員組合。

`pszLocale`

指定排序的地區設定資訊。如果該值為空，將使用在自訂對話方塊中指定的地區設定。

`pbModified`

指向一個變數的指標，如果在處理訊息時修改文件，則該變數將設定為 TRUE，否則將設定為 FALSE。此參數可以是 NULL。如果函式失敗，變數不會變更。

`nNumOfColumns`

指定在 `anColumns` 欄位中指定的欄數。

`anColumns`

指定一個 [COLUMN\_INFO 結構](../structure/column_info) 陣列，每個結構包含要排序的欄和要使用的旗標。此欄位不能為NULL。

## 返回值

如果行或欄已排序，返回 S\_OK；如果沒有進行任何排序 (例如因為文件已套用篩選)，返回 S\_FALSE。負值表示失敗。如果指定了 SORT\_SELECTION\_ONLY 但沒有選取任何內容，返回值為 E\_NO\_SELECTION；如果 `nNumOfColumns` 為 0，或在非 CSV 文件中指定了欄，返回值為 E\_INVALIDARG。在快速檢視模式中，除非已啟用編輯，否則返回值為 E\_NOTIMPL。

## 範例

以下範例會將 CSV 文件依第二欄的數字從大到小排序。標題不會排序。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	COLUMN_INFO ci = { 0 };
	ci.iCol = 1;            // 第二欄
	ci.nFlags = SORT_NUM;   // 若要從小到大排序，請加上 SORT_ASCEND
	Editor_Sort( hwndView, SORT_STABLE, L"", 1, &ci, NULL );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor Professional Version 16.4 或之後的版本。
