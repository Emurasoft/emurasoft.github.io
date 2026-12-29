# scrollBy 方法 (Window 对象)

通过指定的相对数量滚动窗口。

### \[JavaScript\]

```javascript
scrollBy( dx, dy );
```

### \[VBScript\]

```vbscript
scrollBy dx, dy
```

## 参数

`dx`

指定水平滚动量 (以列为单位)。

`dy`

指定垂直滚动量 (以行为单位)。

## 备注

如果 Window 对象不是 EmEditor 窗口，则会发生错误。

## 示例

### \[JavaScript\]

下面的示例向下滚动 10 行。光标不会移动。

```javascript
scrollBy( 0, 10 );
```

## 版本

支持 EmEditor 4.00 或之后的版本。
