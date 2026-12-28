# Redraw 属性 (Window 对象)

在 EmEditor 中允许或禁止重绘变更。

### \[JavaScript\]

```javascript
b = Redraw;
Redraw = b;
```

### \[VBScript\]

```vbscript
b = Redraw
Redraw = b
```

## 备注

如果 Window 对象不是 EmEditor 窗口，则会发生错误。

## 示例

### \[JavaScript\]

下面的示例在宏更改文本期间不重绘窗口，因此宏运行得更快。

```javascript
Redraw = false;
for( i = 1; i <= 1000; i++ ) {
	document.writeln( i );
}
Redraw = true;
```

## 版本

支持 EmEditor 5.00 或之后的版本。
