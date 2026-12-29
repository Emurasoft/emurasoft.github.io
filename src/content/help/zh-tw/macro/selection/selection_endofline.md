# EndOfLine 方法 (Selection 物件)

把游標移到目前行的尾端。

### \[JavaScript\]

```javascript
document.selection.EndOfLine( [ bExtend [, nFlags ] ] );
```

### \[VBScript\]

```vbscript
document.selection.EndOfLine [ bExtend [, nFlags ] ]
```

## 參數

`bExtend`

選用。指定是否折疊被移動的文字。預設的值為 false，並且所移動的文字被折疊。

`nFlags`

選用。指定一個下列值的組合:

|     |     |
| --- | --- |
| eeLineView | 指定顯示行。 |
| eeLineLogical | 指定邏輯行。 |

## 範例

### \[JavaScript\]

以下範例會在目前行的行尾加上逗號。

```javascript
document.selection.EndOfLine( false, eeLineLogical );
document.selection.Text = ",";
```

## 版本

支援 EmEditor 4.00 或之後的版本。
