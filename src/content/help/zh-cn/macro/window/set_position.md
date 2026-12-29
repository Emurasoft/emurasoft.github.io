# SetPosition 方法 (Window 对象)

设置窗口的大小和位置。

### \[JavaScript\]

```javascript
wnd.SetPosition( x, y, width, height );
```

### \[VBScript\]

```vbscript
wnd.SetPosition x, y, width, height
```

## 参数

`x`

以像素为单位指定窗口的水平位置。

`y`

以像素为单位指定窗口的垂直位置。

`width`

以像素为单位指定窗口的宽度。

`height`

以像素为单位指定窗口的高度。

## 备注

位置采用屏幕坐标。对于子窗口，位置相对于父窗口的工作区。

## 示例

### \[JavaScript\]

下面的示例将 EmEditor 窗口移动到屏幕的左上角，并更改其大小。

```javascript
Window.SetPosition( 0, 0, 1200, 800 );
```

## 版本

支持 EmEditor 7.00 或之后的版本。
