# NewLine 方法 (Selection 物件)

在游標處插入指定的新行數。

### \[JavaScript\]

```javascript
document.selection.NewLine( [ nCount ] );
```

### \[VBScript\]

```vbscript
document.selection.NewLine [ nCount ]
```

## 參數

`nCount`

選用。指定游標位置處的新行數。預設值是 1。

## 範例

### \[JavaScript\]

以下範例會插入兩個換行字元。

```javascript
document.selection.NewLine( 2 );
```

## 版本

支援 EmEditor 4.00 或之後的版本。
