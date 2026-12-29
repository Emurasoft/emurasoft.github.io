# LineDown 方法 (Selection 物件)

把游標下移指定的行數。

### \[JavaScript\]

```javascript
document.selection.LineDown( [ bExtend [, nCount ] ] );
```

### \[VBScript\]

```vbscript
document.selection.LineDown [ bExtend [, nCount ] ]
```

## 參數

`bExtend`

選用。指定是否折疊被移動的文字。預設的值為 false，並且所移動的文字被折疊。

`nCount`

選用。指定下移的行數。預設值是 1。如果指定的是負數，該方法與 [**LineUp** 方法](selection_lineup) 的行為相同。如果指定值為 0，該方法的行為與指定值為 1 時的行為相同。

## 範例

### \[JavaScript\]

以下範例會選取目前的行和下一行。

```javascript
document.selection.StartOfLine( false, eeLineLogical );
document.selection.LineDown( true, 2 );
```

## 版本

支援 EmEditor 4.00 或之後的版本。
