# CharRight 方法 (Selection 物件)

把游標向右移動指定的字元數。

### \[JavaScript\]

```javascript
document.selection.CharRight( [ bExtend [, nCount ] ] );
```

### \[VBScript\]

```vbscript
document.selection.CharRight [ bExtend [, nCount ] ]
```

## 參數

`bExtend`

選用。指定是否折疊被移動的文字。預設的值為 false，並且所移動的文字被折疊。

`nCount`

選用。指定向右移動的字元數。預設值是 1。如果指定的是負數，該方法與 [**CharLeft** 方法](selection_charleft) 的行為相同。如果指定的是 0，會向右移動 1 個字元。

## 範例

### \[JavaScript\]

以下範例會選取接下來的五個字元。

```javascript
document.selection.CharRight( true, 5 );
```

## 版本

支援 EmEditor 4.00 或之後的版本。
