# Delimiter 屬性 (Csv 物件)

檢索或設定目前的 Csv 物件的分隔符號。分隔符號的長度必須為 1 到 39 個字元。

### \[JavaScript\]

```javascript
s = object.Delimiter;
object.Delimiter = s;
```

### \[VBScript\]

```vbscript
s = object.Delimiter
object.Delimiter = s
```

## 範例

### \[JavaScript\]

以下範例會在輸出列中列出所有 CSV 格式的名稱和分隔符號。

```javascript
OutputBar.Visible = true;
csvs = editor.CsvList;
for( i = 1; i <= csvs.Count; i++ ) {
	OutputBar.writeln( csvs.Item( i ).Name + ": " + csvs.Item( i ).Delimiter );
}
```

## 版本

支援 EmEditor 15.2 或之後的版本。
