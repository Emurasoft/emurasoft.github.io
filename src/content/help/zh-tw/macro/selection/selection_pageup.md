# PageUp 方法 (Selection 物件)

在文件中，把游標上移指定的頁數。

### \[JavaScript\]

```javascript
document.selection.PageUp( [ bExtend [, nCount ] ] );
```

### \[VBScript\]

```vbscript
document.selection.PageUp [ bExtend [, nCount ] ]
```

## 參數

`bExtend`

選用。指定是否折疊被移動的文字。預設的值為 false，並且所移動的文字被折疊。

`nCount`

選用。指定上移的頁數。預設值是 1。如果指定的是負數，該方法與 [**PageDown** 方法](selection_pagedown) 的行為相同。如果指定值為 0，該方法的行為與指定值為 1 時的行為相同。

## 範例

### \[JavaScript\]

以下範例會選取從游標到上一頁的文字。

```javascript
document.selection.PageUp( true );
```

## 版本

支援 EmEditor 4.00 或之後的版本。
