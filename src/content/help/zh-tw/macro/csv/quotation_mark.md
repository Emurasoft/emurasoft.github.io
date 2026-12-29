# QuotationMark 屬性 (Csv 物件)

檢索或設定目前的 Csv 物件的引號標記。該值必須是單個字元。

### \[JavaScript\]

```javascript
ch = object.QuotationMark;
object.QuotationMark = ch;
```

### \[VBScript\]

```vbscript
ch = object.QuotationMark
object.QuotationMark = ch
```

## 範例

### \[JavaScript\]

以下範例會顯示第一個 CSV 格式的引號。

```javascript
alert( editor.CsvList.Item( 1 ).QuotationMark );
```

## 版本

支援 EmEditor 20.1 或之後的版本。
