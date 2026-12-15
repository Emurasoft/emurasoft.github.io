# LogicalToSerial 方法 (Document 对象)

将指定位置的逻辑坐标转换为从 1 开始的串行位置。

### \[JavaScript\]

```javascript
nSerialPos = document.LogicalToSerial( x, y );
```

### \[VBScript\]

```vbscript
nSerialPos = document.LogicalToSerial( x, y )
```

## 参数

`x`

指定从 1 开始的水平（字符）位置。

`y`

指定从 1 开始的垂直（行）位置。

## 示例

### \[JavaScript\]

```javascript
n = document.LogicalToSerial( 5, 1 );
```

### \[VBScript\]

```vbscript
n = document.LogicalToSerial( 5, 1 )
```

## 版本

支持 EmEditor Professional 17.0 或之后的版本。
