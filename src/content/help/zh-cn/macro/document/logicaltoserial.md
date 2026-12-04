# LogicalToSerial 方法 (Document 对象)

将指定位置的逻辑坐标转换为基于单个的串行位置。

## 

### \[JavaScript\]

```javascript
nSerialPos = document.LogicalToSerial( x, y );
```

### \[VBScript\]

```vbscript
nSerialPos = document.LogicalToSerial( x, y )
```

## 参数

_x_

指定基于单个的水平（字符）位置。

_y_

指定基于单个的垂直（行）位置。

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
