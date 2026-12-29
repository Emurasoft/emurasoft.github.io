# Title 屬性 (Csv 物件)

指定此格式的工具列按鈕上的文字。與在自訂對話方塊中 [**CSV** 頁面](../../dlg/customize/csv/index) 上的 **工具列按鈕標題** 文字方塊對應。標題的長度必須為 1 到 39 個字元。

### \[JavaScript\]

```javascript
s = object.Title;
object.Title = s;
```

### \[VBScript\]

```vbscript
s = object.Title
object.Title = s
```

## 範例

### \[JavaScript\]

以下範例會變更第一個 CSV 格式的這項設定。

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).Title = "CSV";
editor.CsvList = csvs;
```

## 版本

支援 EmEditor 19.4 或之後的版本。
