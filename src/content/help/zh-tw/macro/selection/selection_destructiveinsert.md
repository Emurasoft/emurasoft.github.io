# DestructiveInsert 方法 (Selection 物件)

插入文字，覆蓋已存在的文字。

### \[JavaScript\]

```javascript
document.selection.DestructiveInsert( str );
```

### \[VBScript\]

```vbscript
document.selection.DestructiveInsert str
```

## 參數

`str`

指定要插入的字串，覆蓋已存在的文字。

## 範例

### \[JavaScript\]

以下範例會以「****」覆寫文件的前 4 個字元。

```javascript
document.selection.StartOfDocument();
document.selection.DestructiveInsert( "****" );
```

## 版本

支援 EmEditor 4.00 或之後的版本。
