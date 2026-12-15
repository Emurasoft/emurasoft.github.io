# CombineColumns 方法 (Document 對象)

在 CSV 模式下合併指定欄。

### \[JavaScript\]

```javascript
document.CombineColumns( iColumn1, iColumn2, nFlags, strInsert, strSortType, nCombineFlags, strLocale );
```

### \[VBScript\]

```vbscript
document.CombineColumns iColumn1, iColumn2, nFlags, strInsert, strSortType, nCombineFlags, strLocale
```

## 參數

`iColumn1`

指定要合併的首欄。欄號從 1 開始。

`iColumn2`

指定要合併的最後一欄。

`nFlags`

您可以指定以下值之一。如果省略，則會用 eeColumnConcat。

| 值 | 含義 |
| --- | --- |
| eeColumnConcat | 串連從 `iColumn1` 到 `iColumn2` 的欄，可以選擇使用 `strInsert` 作為分隔符。 |
| eeColumnCoalesce | 用第一個非空值把從 `iColumn1` 到 `iColumn2` 的欄合併為一欄。 |

`strInsert`

當串連欄時，指定一個字串作為分隔符。如果省略，則會用空字串。

`strSortType`

指定包含旗標的字串。如果此項為空或省略，則不會執行排序。

語法：

option (+/-)

option: 從下表中選擇一種排序選項：

|     |     |
| --- | --- |
| A | 對文字進行排序。 |
| D | 對日期和時間進行排序。 |
| I | 對 IPv4 位址進行排序。 |
| P | 對 IPv6 位址進行排序。 |
| L | 按字元數對字串進行排序。 |
| N | 對數字進行排序。 |
| O | 按出現次數排序。 |
| R | 隨機排序。 |
| V | 反向排序。 |
| W | 按字數排序字串。 |

(+/-)：從下表中選擇一種排序選項。對於 R 和 V，省略此欄位：

|     |     |
| --- | --- |
| + | 升序。 |
| - | 降序。 |

範例：

|     |     |
| --- | --- |
| A+ | 按升序對文字進行排序。 |
| N- | 按降序對數字進行排序。 |

`nCombineFlags`

您可以指定以下值的組合。要刪除重複字串，一定要指定 eeRemoveDuplicates。僅當 `strSortType` 不為空時，才能指定其他旗標。可以省略此參數。

|     |     |
| --- | --- |
| eeCombineLinesIgnoreCase | 在檢查相鄰的重複儲存格時忽略大小寫。 |
| eeRemoveDuplicates | 刪除重複字串。 |
| eeSortBinaryComparison | 用忽略地區設定資訊的快速二進位排序演算法進行排序。 |
| eeSortDigitsAsNumbers | 即使按字母順序排序，數字也按數字大小進行排序。開頭負號和開頭小數點不屬於數字。 |
| eeSortGroupIdentical | 當按出現次數排序時，群組相同的字串。 |
| eeSortIgnoreCase | 排序時忽略大小寫。 |
| eeSortIgnoreKanaType | 平假名和片假名字元作為相同比較。 |
| eeSortIgnoreNonSpace | 忽略非間距字元。 |
| eeSortIgnoreSymbols | 忽略符號。 |
| eeSortIgnoreWidth | 忽略半形和全形字元之間的差異。 |
| eeSortIgnorePrefix | 按數字排序時，忽略開頭的非數字字元。 |
| eeSortLengthView | 按文字長度排序時，全形字元被視為 2 個字元。 |
| eeSortRemoveEmpty | 刪除空字串。 |
| eeSortStable | 使用穩定排序來維持相同記錄的相對順序。穩定排序的速度會較慢。 |
| eeSortStringSort | 連字元和撇號被視為普通字元。 |

`strLocale`

指定用於排序的地區設定，例如："en-US"。如果該值為空或被省略，將使用在自訂對話方塊中「排序」頁面上指定的地區設定。

## 範例

以下範例將欄 1 和欄 2 串連為一欄。

### \[JavaScript\]

```javascript
document.CombineColumns( 1, 2 );
```

### \[VBScript\]

```vbscript
document.CombineColumns 1, 2
```

## 版本

支援 EmEditor Professional 19.7 或之後的版本。
