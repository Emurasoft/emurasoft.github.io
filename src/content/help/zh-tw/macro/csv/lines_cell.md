# LinesCell 屬性 (Csv 物件)

指定一個儲存格最多可以包含幾個換行字元。僅當 [`AllowNL`](allow_nl) 屬性為 true 時才會使用。與在自訂對話方塊中 [**CSV** 頁面](../../dlg/customize/csv/index) 上的 **一個儲存格中的最大換行數** 文字方塊對應。該值必須在 1 到 10,000,000 之間。

### \[JavaScript\]

```javascript
n = object.LinesCell;
object.LinesCell = n;
```

### \[VBScript\]

```vbscript
n = object.LinesCell
object.LinesCell = n
```

## 範例

### \[JavaScript\]

以下範例會變更第一個 CSV 格式的這項設定。

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).LinesCell = 100;
editor.CsvList = csvs;
```

## 版本

支援 EmEditor 19.4 或之後的版本。
