# RowHeading 屬性 (Csv 物件)

指定左側有幾欄是列標題。與在自訂對話方塊中 [**CSV 格式** 頁面](../../dlg/customize/csv/index) 上的 **列標題** 文字方塊對應。該值必須在 0 到 8 之間。

### \[JavaScript\]

```javascript
n = object.RowHeading;
object.RowHeading = n;
```

### \[VBScript\]

```vbscript
n = object.RowHeading
object.RowHeading = n
```

## 範例

### \[JavaScript\]

以下範例會變更第一個 CSV 格式的這項設定。

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).RowHeading = 1;
editor.CsvList = csvs;
```

## 版本

支援 EmEditor Profesional 22.0 或之後的版本。
