# selection 屬性 (Document 物件)

檢索 [Selection 物件](../selection/index)。

### \[JavaScript\]

```javascript
sel = document.selection;
```

### \[VBScript\]

```vbscript
Set sel = document.selection
```

## 範例

### \[JavaScript\]

以下範例會選取目前的行，並顯示其文字。

```javascript
sel = document.selection;
sel.SelectLine();
alert( sel.Text );
```

## 版本

支援 EmEditor 4.00 或之後的版本。
