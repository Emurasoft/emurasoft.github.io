# PageDown 方法 (Selection 對象)

在文檔中，把游標下移指定的頁數。

## 

### \[JavaScript\]

```javascript
document.selection.PageDown( [ bExtend [, nCount ] ] );
```

### \[VBScript\]

```vbscript
document.selection.PageDown [ bExtend [, nCount ] ]
```

## 參數

_bExtend_

可選項。指定是否折疊被移動的文字。預設的值為 false，并且所移動的文字被折疊。

_nCount_

可選項。指定下移的頁數。預設值是 1。如果指定的是負數，該方法與 [**PageUp** 方法](selection_pageup) 相同。如果指定值為 0，該方法的行為與指定值為 1 時的行為相同。

## 版本

支持 EmEditor 4.00 或之後的版本。
