# SerialToLogical 方法 (Document 物件)

將串行位置轉換為邏輯坐標，並檢索在 [`Point` 物件](../point/index) 中的位置。

### \[JavaScript\]

```javascript
point = document.SerialToLogical( nSerialPos );
```

### \[VBScript\]

```vbscript
Set point = document.SerialToLogical( nSerialPos )
```

## 參數

`nSerialPos`

指定串行位置，它是從整個文字的開頭算起、從 1 開始的字元索引。

## 範例

### \[JavaScript\]

```javascript
point = document.SerialToLogical( 10 );
x = point.x;
y = point.y;
```

### \[VBScript\]

```vbscript
Set point = document.SerialToLogical( 10 )
x = point.x
y = point.y
```

## 版本

支援 EmEditor Professional 17.0 或之後的版本。
