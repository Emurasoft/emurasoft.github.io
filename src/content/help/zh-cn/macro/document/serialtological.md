# SerialToLogical 方法 (Document 对象)

将串行位置转换为逻辑坐标，并检索在 [`Point` 对象](../point/index) 中的位置。

### \[JavaScript\]

```javascript
point = document.SerialToLogical( nSerialPos );
```

### \[VBScript\]

```vbscript
Set point = document.SerialToLogical( nSerialPos )
```

## 参数

`nSerialPos`

指定串行位置，它是从整个文本的开头算起、从 1 开始的字符索引。

## 示例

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

支持 EmEditor Professional 17.0 或之后的版本。
