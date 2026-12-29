# hWnd 属性 (Window 对象)

检索或设置窗口的句柄值。

### \[JavaScript\]

```javascript
h = wnd.hWnd;
wnd.hWnd = h;
```

### \[VBScript\]

```vbscript
h = wnd.hWnd
wnd.hWnd = h
```

## 示例

### \[JavaScript\]

下面的示例以十六进制数显示 EmEditor 窗口的句柄，与 Spy++ 等程序的显示方式相同。

```javascript
alert( Number( Window.hWnd ).toString( 16 ) );
```

## 版本

支持 EmEditor 7.00 或之后的版本。
