# Add 方法 (CsvList 集合)

將 CSV 格式新增到清單的結尾。

### \[JavaScript\]

```javascript
list.Add( strName, strDelimiter );
```

### \[VBScript\]

```vbscript
list.Add strName, strDelimiter
```

## 參數

`strName`

指定一個名稱。名稱的長度必須為 1 到 39 個字元。

`strDelimiter`

指定一個分隔符號。分隔符號的長度必須為 1 到 39 個字元。

## 備註

該集合最多可包含 64 個項目。

只有將集合指派給 Editor 物件的 [`CsvList` 屬性](../editor/csv_list)時，才會儲存變更。

## 範例

### \[JavaScript\]

以下範例會新增以直線符號 (|) 分隔的 CSV 格式。

```javascript
csvs = editor.CsvList;
csvs.Add( "Vertical bar", "|" );
editor.CsvList = csvs;
```

## 版本

支援 EmEditor 19.4 或之後的版本。
