# LogicalToSerial 方法 (Document 物件)

將指定位置的邏輯坐標轉換為從 1 開始的串行位置。

### \[JavaScript\]

```javascript
nSerialPos = document.LogicalToSerial( x, y );
```

### \[VBScript\]

```vbscript
nSerialPos = document.LogicalToSerial( x, y )
```

## 參數

`x`

指定從 1 開始的水平（字元）位置。

`y`

指定從 1 開始的垂直（行）位置。

## 範例

### \[JavaScript\]

```javascript
n = document.LogicalToSerial( 5, 1 );
```

### \[VBScript\]

```vbscript
n = document.LogicalToSerial( 5, 1 )
```

## 版本

支援 EmEditor Professional 17.0 或之後的版本。
