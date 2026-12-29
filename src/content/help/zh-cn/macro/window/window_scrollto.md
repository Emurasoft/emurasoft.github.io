# scrollTo 方法 (Window 对象)

把窗口滚动至指定的位置。

### \[JavaScript\]

```javascript
scrollTo( x, y);
```

### \[VBScript\]

```vbscript
scrollTo x, y
```

## 参数

`x`

指定要滚动到的水平位置 (以列为单位)。该位置从 1 开始。

`y`

指定要滚动到的垂直位置 (以行为单位)。该位置从 1 开始。

## 备注

如果 Window 对象不是 EmEditor 窗口，则会发生错误。

## 示例

### \[JavaScript\]

下面的示例显示文档的开头。光标不会移动。

```javascript
scrollTo( 1, 1 );
```

## 版本

支持 EmEditor 4.00 或之后的版本。
