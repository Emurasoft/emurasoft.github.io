# StartOfLine 方法 (Selection 物件)

把游標移動到行首。

### \[JavaScript\]

```javascript
document.selection.StartOfLine( [ bExtend [, nFlags ] ]
);
```

### \[VBScript\]

```vbscript
document.selection.StartOfLine [ bExtend [, nFlags ] ]
```

## 參數

`bExtend`

選用。指定是否折疊被移動的文字。預設的值為 false，並且所移動的文字被折疊。

`nFlags`

指定一個下列值的組合:

|     |     |
| --- | --- |
| eeLineView | 指定顯示行。 |
| eeLineLogical | 指定邏輯行。 |
| eeLineHomeText | 移動到文字的開始位置，不算空白。 |

## 範例

### \[JavaScript\]

以下範例會在目前行的文字前面插入「// 」。

```javascript
document.selection.StartOfLine( false, eeLineLogical | eeLineHomeText );
document.selection.Text = "// ";
```

## 版本

支援 EmEditor 4.00 或之後的版本。
