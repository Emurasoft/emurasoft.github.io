# WordRight 方法 (Selection 物件)

把游標向右移指定的單字數。

### \[JavaScript\]

```javascript
document.selection.WordRight( [ bExtend [, nCount ] ] );
```

### \[VBScript\]

```vbscript
document.selection.WordRight [ bExtend [, nCount ] ]
```

## 參數

`bExtend`

選用。指定是否折疊被移動的文字。預設的值為 false，並且所移動的文字被折疊。

`nCount`

選用。指定向右移的單字數。預設值是 1。如果指定的是負數，該方法與
[**WordLeft** 方法](selection_wordleft) 的行為相同。如果指定值為 0，該方法的行為與指定值為 1 時的行為相同。

## 範例

### \[JavaScript\]

以下範例會刪除游標右邊的單字。

```javascript
document.selection.WordRight( true );
document.selection.Delete();
```

## 版本

支援 EmEditor 4.00 或之後的版本。
