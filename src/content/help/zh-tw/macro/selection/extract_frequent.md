# ExtractFrequent 方法 (Selection 物件)

將常用字串擷取到新文件中。

### \[JavaScript\]

```javascript
document.selection.ExtractFrequent( [ nType [, nFlags [, nCsvFormat [, nNumOfLines [, sIgnore ] ] ] ] ] );
```

### \[VBScript\]

```vbscript
document.selection.ExtractFrequent [ nType [, nFlags [, nCsvFormat [, nNumOfLines [, sIgnore ] ] ] ] ]
```

## 參數

`nType`

選用。指定下列值之一。如果省略，則使用 eeFreqTypeLines。

| 值 | 含義 |
| --- | --- |
| eeFreqTypeLines | 建立一個常用行清單。 |
| eeFreqTypeWords | 建立一個常用詞清單。單字是由非字母數字字元包圍的字串，可以透過在 **自訂** 對話方塊中的 [**編輯** 頁面](../../dlg/customize/edit/index) 上的 **將以下字元識別為英數字元** 文字方塊來自訂。 |
| eeFreqTypeCells | 建立一個常用儲存格清單。僅當 CSV 文件處於使用中狀態時可用。 |
| eeFreqTypeIPv4 | 建立一個常用 IPv4 地址清單。 |
| eeFreqTypeIPv6 | 建立一個常用 IPv6 地址清單。 |
| eeFreqTypeUri | 建立一個常用 URI 的清單。 |
| eeFreqTypeEmail | 建立一個常用電子郵件地址清單。 |

`nFlags`

選用。指定下列值的組合。如果省略，則使用 0。

| 值 | 含義 |
| --- | --- |
| eeFindReplaceCase | 大小寫需符合。 |
| eeFindReplaceOpenDoc | 在同一個框架視窗中，搜尋所有開啟的文件。 |
| eeFindReplaceSelOnly | 僅在選區內搜尋。 |

`nCsvFormat`

選用。指定要顯示的 CSV 格式，即該格式在 **自訂** 對話方塊的 [**CSV 格式** 頁面](../../dlg/customize/csv/index) 清單中的索引 (從 1 開始)。如果指定 0 或省略，則使用上次在 **擷取常用字串** 對話方塊中選擇的 CSV 格式。

`nNumOfLines`

選用。指定要擷取的最大字串數。實際輸出可能會超過此數字，以便包括所有同一頻率偵測到的多個字串。如果指定 0 或省略，則使用上次在 **擷取常用字串** 對話方塊中設定的數值。

`sIgnore`

選用。指定在計算常用字串時要忽略的字串。多個字串必須用換行符 (\\n) 分隔。如果省略，則使用空字串。

## 備註

必須啟用視窗標籤頁。

## 範例

### \[JavaScript\]

以下範例會在新文件中列出文件中的常用單字。

```javascript
document.selection.ExtractFrequent( eeFreqTypeWords );
```

## 版本

支援 EmEditor Professional Version 21.9 或之後的版本。
