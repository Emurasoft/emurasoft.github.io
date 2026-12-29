# MinDetectDelimiter 屬性 (Csv 物件)

指定每一行至少要有幾個分隔符號，EmEditor 才會偵測到此格式。與在自訂對話方塊中 [**CSV** 頁面](../../dlg/customize/csv/index) 上的 **要偵測的最少分隔符號數** 文字方塊對應。該值必須在 1 到 255 之間。

### \[JavaScript\]

```javascript
n = object.MinDetectDelimiter;
object.MinDetectDelimiter = n;
```

### \[VBScript\]

```vbscript
n = object.MinDetectDelimiter
object.MinDetectDelimiter = n
```

## 範例

### \[JavaScript\]

以下範例會變更第一個 CSV 格式的這項設定。

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).MinDetectDelimiter = 2;
editor.CsvList = csvs;
```

## 版本

支援 EmEditor 19.4 或之後的版本。
