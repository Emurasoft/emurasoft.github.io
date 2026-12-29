# EnableTitle 屬性 (Csv 物件)

指定是否在此格式的工具列按鈕上顯示 [`Title`](title) 屬性的文字。與在自訂對話方塊中 [**CSV** 頁面](../../dlg/customize/csv/index) 上的 **工具列按鈕標題** 核取方塊對應。

### \[JavaScript\]

```javascript
b = object.EnableTitle;
object.EnableTitle = b;
```

### \[VBScript\]

```vbscript
b = object.EnableTitle
object.EnableTitle = b
```

## 範例

### \[JavaScript\]

以下範例會變更第一個 CSV 格式的這項設定。

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).EnableTitle = true;
editor.CsvList = csvs;
```

## 版本

支援 EmEditor 19.4 或之後的版本。
