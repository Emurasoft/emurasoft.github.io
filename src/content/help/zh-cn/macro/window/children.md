# Children 属性 (Window 对象)

返回代表子窗口的 [`Windows` 集合](../windows/index)。

### \[JavaScript\]

```javascript
wnds = wnd.Children;
```

### \[VBScript\]

```vbscript
Set wnds = wnd.Children
```

## 备注

该集合包含所有子孙窗口，而不仅仅是直接子窗口。

## 示例

### \[JavaScript\]

下面的示例列出 EmEditor 窗口内各窗口的类名。

```javascript
OutputBar.Visible = true;
wnds = Window.Children;
for( i = 1; i <= wnds.Count; i++ ) {
	OutputBar.writeln( wnds.Item( i ).ClassName );
}
```

## 版本

支持 EmEditor 7.00 或之后的版本。
