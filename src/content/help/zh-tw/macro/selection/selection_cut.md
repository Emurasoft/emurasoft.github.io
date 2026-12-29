# Cut 方法 (Selection 物件)

複製選取的文字到剪貼簿上並在原先的位置處刪除該文字。

### \[JavaScript\]

```javascript
document.selection.Cut();
```

### \[VBScript\]

```vbscript
document.selection.Cut
```

## 範例

### \[JavaScript\]

以下範例會剪下目前的行。

```javascript
document.selection.SelectLine();
document.selection.Cut();
```

## 版本

支援 EmEditor 4.00 或之後的版本。
