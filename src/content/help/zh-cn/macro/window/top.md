# Top 属性 (Window 对象)

以像素为单位返回或设置指定窗口的垂直位置。

### \[JavaScript\]

```javascript
y = wnd.Top;
wnd.Top = y;
```

### \[VBScript\]

```vbscript
y = wnd.Top
wnd.Top = y
```

## 备注

返回的位置采用屏幕坐标。为子窗口设置此属性时，位置相对于父窗口的工作区。

## 示例

### \[JavaScript\]

下面的示例将 EmEditor 窗口移动到屏幕的顶部。

```javascript
Window.Top = 0;
```

## 版本

支持 EmEditor 7.00 或之后的版本。
