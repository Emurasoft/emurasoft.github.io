# AllowDelimiter 屬性 (Csv 物件)

指定是否允許引號內的儲存格包含分隔符號。與在自訂對話方塊中 [**CSV** 頁面](../../dlg/customize/csv/index) 上的 **允許分隔符號在引號內** 核取方塊對應。

### \[JavaScript\]

```javascript
b = object.AllowDelimiter;
object.AllowDelimiter = b;
```

### \[VBScript\]

```vbscript
b = object.AllowDelimiter
object.AllowDelimiter = b
```

## 範例

### \[JavaScript\]

以下範例會變更第一個 CSV 格式的這項設定。

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).AllowDelimiter = true;
editor.CsvList = csvs;
```

## 版本

支援 EmEditor 19.4 或之後的版本。
