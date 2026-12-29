# SelectAll 方法 (Selection 物件)

選擇整個文件。

### \[JavaScript\]

```javascript
document.selection.SelectAll();
```

### \[VBScript\]

```vbscript
document.selection.SelectAll
```

## 範例

### \[JavaScript\]

以下範例會顯示文件中不含換行字元的字元數。

```javascript
document.selection.SelectAll();
str = document.selection.Text.replace( /[\r\n]/g, "" );
document.selection.Collapse();
alert( str.length );
```

## 版本

支援 EmEditor 4.00 或之後的版本。
