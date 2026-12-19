# Item 屬性 (CsvList 集合)

檢索指定索引的 [`Csv` 物件](../csv/index)。

### \[JavaScript\]

```javascript
csv = editor.CsvList.Item( Index );
```

### \[VBScript\]

```vbscript
Set csv = editor.CsvList.Item( Index )
```

## 參數

`Index`

將 Csv 物件的索引指定為基於 1 的整數。

## 範例

### \[JavaScript\]

```javascript
alert( "第一個 Csv 對象的名稱：" + editor.CsvList.Item(1).Name );
```

### \[VBScript\]

```vbscript
alert "第一個 Csv 對象的名稱：" & editor.CsvList.Item(1).Name
```

## 版本

支援 EmEditor 19.4 或之後的版本。
