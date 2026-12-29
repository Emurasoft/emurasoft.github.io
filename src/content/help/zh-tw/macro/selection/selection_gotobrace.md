# GoToBrace 方法 (Selection 物件)

把游標移動到相對應的括號處。

### \[JavaScript\]

```javascript
document.selection.GoToBrace( [ bExtend ] );
```

### \[VBScript\]

```vbscript
document.selection.GoToBrace [ bExtend ]
```

## 參數

`bExtend`

選用。指定是否折疊被移動的文字。預設的值為 false，並且所移動的文字被折疊。

## 範例

### \[JavaScript\]

以下範例會選取從游標處的括號到對應括號的文字。

```javascript
document.selection.GoToBrace( true );
```

## 版本

支援 EmEditor 4.00 或之後的版本。
