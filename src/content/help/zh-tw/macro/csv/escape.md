# Escape 屬性 (Csv 物件)

指定是否將前面有反斜線的分隔符號視為一般字元。與在自訂對話方塊中 [**CSV** 頁面](../../dlg/customize/csv/index) 上的 **使用逸出字元** 核取方塊對應。

### \[JavaScript\]

```javascript
b = object.Escape;
object.Escape = b;
```

### \[VBScript\]

```vbscript
b = object.Escape
object.Escape = b
```

## 範例

### \[JavaScript\]

以下範例會變更第一個 CSV 格式的這項設定。

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).Escape = true;
editor.CsvList = csvs;
```

## 版本

支援 EmEditor 19.4 或之後的版本。
