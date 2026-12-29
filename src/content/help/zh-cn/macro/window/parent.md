# Parent 属性 (Window 对象)

返回父窗口对象。

### \[JavaScript\]

```javascript
w = wnd.Parent;
```

### \[VBScript\]

```vbscript
Set w = wnd.Parent
```

## 备注

此属性是只读的。如果该窗口没有父窗口，此属性返回 null (在 VBScript 中为 Nothing)。

## 示例

### \[JavaScript\]

下面的示例显示包含文本区域的窗口的标题。

```javascript
wnd = Window.FindWindow( "EmEditorView", "" );
alert( wnd.Parent.Caption );
```

## 版本

支持 EmEditor 7.00 或之后的版本。
