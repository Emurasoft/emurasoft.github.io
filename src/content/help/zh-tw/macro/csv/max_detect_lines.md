# MaxDetectLines 屬性 (Csv 物件)

指定 EmEditor 判斷檔案是否為此格式時，要檢查的行數。與在自訂對話方塊中 [**CSV** 頁面](../../dlg/customize/csv/index) 上的 **要偵測的最大行數** 文字方塊對應。該值必須為 1 或更大。

### \[JavaScript\]

```javascript
n = object.MaxDetectLines;
object.MaxDetectLines = n;
```

### \[VBScript\]

```vbscript
n = object.MaxDetectLines
object.MaxDetectLines = n
```

## 範例

### \[JavaScript\]

以下範例會變更第一個 CSV 格式的這項設定。

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).MaxDetectLines = 50;
editor.CsvList = csvs;
```

## 版本

支援 EmEditor 19.4 或之後的版本。
