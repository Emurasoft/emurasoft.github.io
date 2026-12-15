# FindWindowByID 方法 (Window 对象)

通过窗口标识符查找子 Window 对象。

### \[JavaScript\]

```javascript
wndChild = wnd.FindWindowByID( id );
```

### \[VBScript\]

```vbscript
Set wndChild = wnd.FindWindowByID( id )
```

## 参数

`id`

指定窗口标识符。

## 备注

此方法搜索该窗口的所有子孙窗口。如果没有窗口具有该标识符，则会发生错误。

## 版本

支持 EmEditor 7.00 或之后的版本。
