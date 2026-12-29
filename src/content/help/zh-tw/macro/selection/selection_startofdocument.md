# StartOfDocument 方法 (Selection 物件)

把游標移動到文件的開始位置。

### \[JavaScript\]

```javascript
document.selection.StartOfDocument( [ bExtend ] );
```

### \[VBScript\]

```vbscript
document.selection.StartOfDocument [ bExtend ]
```

## 參數

`bExtend`

選用。指定是否折疊被移動的文字。預設的值為 false，並且所移動的文字被折疊。

## 範例

### \[JavaScript\]

以下範例會在文件的開頭插入一行。

```javascript
document.selection.StartOfDocument();
document.writeln( "Title" );
```

## 版本

支援 EmEditor 4.00 或之後的版本。
