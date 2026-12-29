# CharLeft 方法 (Selection 物件)

把游標向左移動指定的字元數。

### \[JavaScript\]

```javascript
document.selection.CharLeft( [ bExtend [, nCount ] ] );
```

### \[VBScript\]

```vbscript
document.selection.CharLeft [ bExtend [, nCount ] ]
```

## 參數

`bExtend`

選用。指定是否折疊被移動的文字。預設的值為 false，並且所移動的文字被折疊。

`nCount`

選用。指定向左移動的字元數。預設值是 1。如果指定的是負數，該方法與 [**CharRight** 方法](selection_charright) 的行為相同。如果指定的是 0，會向左移動 1 個字元。

## 範例

### \[JavaScript\]

以下範例會將游標向左移動三個字元。

```javascript
document.selection.EndOfLine();
document.selection.CharLeft( false, 3 );
```

## 版本

支援 EmEditor 4.00 或之後的版本。
