# SelectLine 方法 (Selection 物件)

在游標處選擇一行。

### \[JavaScript\]

```javascript
document.selection.SelectLine();
```

### \[VBScript\]

```vbscript
document.selection.SelectLine
```

## 範例

### \[JavaScript\]

以下範例會將目前的行變更為小寫。

```javascript
document.selection.SelectLine();
document.selection.ChangeCase( eeCaseLowerCase );
```

## 版本

支援 EmEditor 4.00 或之後的版本。
