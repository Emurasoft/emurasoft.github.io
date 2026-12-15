# FindWindow 方法 (Window 对象)

通过类名和/或一个窗口标题查找子 [Window 对象](../window/index)。

### \[JavaScript\]

```javascript
wndChild = wnd.FindWindow( strClass, strCaption );
```

### \[VBScript\]

```vbscript
Set wndChild = wnd.FindWindow( strClass, strCaption )
```

## 参数

`strClass`

指定窗口的类名。如果此参数为空，所有类名相匹配。

`strCaption`

指定窗口名称（标题）。如果此参数为空，所有窗口名称相匹配。

## 备注

此方法只搜索该窗口的直接子窗口。如果没有匹配的子窗口，则会发生错误。

## 示例

### \[JavaScript\]

```javascript
wnd = FindWindow( "EmEditorView", "" );
alert( wnd.Caption );
```

### \[VBScript\]

```vbscript
Set wnd = FindWindow( "EmEditorView", "" )
alert wnd.Caption
```

## 版本

支持 EmEditor 7.00 或之后的版本。
