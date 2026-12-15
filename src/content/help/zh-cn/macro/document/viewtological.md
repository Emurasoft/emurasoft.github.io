# ViewToLogical 方法 (Document 对象)

将指定位置的显示坐标转换为逻辑坐标，并检索 [`Point` 对象](../point/index) 中的位置。

### \[JavaScript\]

```javascript
point = document.ViewToLogical( x, y );
```

### \[VBScript\]

```vbscript
Set point = document.ViewToLogical( x, y )
```

## 参数

`x`

指定从 1 开始的水平（字符）位置。

`y`

指定从 1 开始的垂直（行）位置。

## 示例

### \[JavaScript\]

```javascript
point = document.ViewToLogical( 10, 1 );
x = point.x;
y = point.y;
```

### \[VBScript\]

```vbscript
Set point = document.ViewToLogical( 10, 1 )
x = point.x
y = point.y
```

## 版本

支持 EmEditor Professional 17.0 或之后的版本。
