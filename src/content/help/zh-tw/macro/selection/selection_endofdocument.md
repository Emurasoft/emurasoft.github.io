# EndOfDocument 方法 (Selection 物件)

把游標移到文件末尾。

### \[JavaScript\]

```javascript
document.selection.EndOfDocument( [ bExtend ] );
```

### \[VBScript\]

```vbscript
document.selection.EndOfDocument [ bExtend ]
```

## 參數

`bExtend`

選用。指定是否折疊被移動的文字。預設的值為 false，並且所移動的文字被折疊。

## 範例

### \[JavaScript\]

以下範例會在文件的結尾加上一行。

```javascript
document.selection.EndOfDocument();
document.writeln( "The end" );
```

## 版本

支援 EmEditor 4.00 或之後的版本。
