# PageDown 方法 (Selection 物件)

在文件中，把游標下移指定的頁數。

### \[JavaScript\]

```javascript
document.selection.PageDown( [ bExtend [, nCount ] ] );
```

### \[VBScript\]

```vbscript
document.selection.PageDown [ bExtend [, nCount ] ]
```

## 參數

`bExtend`

選用。指定是否折疊被移動的文字。預設的值為 false，並且所移動的文字被折疊。

`nCount`

選用。指定下移的頁數。預設值是 1。如果指定的是負數，該方法與 [**PageUp** 方法](selection_pageup) 的行為相同。如果指定值為 0，該方法的行為與指定值為 1 時的行為相同。

## 範例

### \[JavaScript\]

以下範例會將游標向下移動 2 頁。

```javascript
document.selection.PageDown( false, 2 );
```

## 版本

支援 EmEditor 4.00 或之後的版本。
