# LineOpen 方法 (Selection 物件)

在兩行之間插入一個空行。

### \[JavaScript\]

```javascript
document.selection.LineOpen( [ bAbove ] );
```

### \[VBScript\]

```vbscript
document.selection.LineOpen [ bAbove ]
```

## 參數

`bAbove`

選用。如果 true 被指定，在目前行的開始插入一個新行。如果 false 被指定，在目前行的末尾插入一個新行。預設值是 false。

## 範例

### \[JavaScript\]

以下範例會在目前行的上方插入空行。

```javascript
document.selection.LineOpen( true );
```

## 版本

支援 EmEditor 4.00 或之後的版本。
