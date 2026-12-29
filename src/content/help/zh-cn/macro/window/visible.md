# Visible 属性 (Window 对象)

返回是否窗口可见。

### \[JavaScript\]

```javascript
b = wnd.Visible;
```

### \[VBScript\]

```vbscript
b = wnd.Visible
```

## 示例

### \[JavaScript\]

下面的示例在输出栏中显示所有程序的可见窗口的标题。

```javascript
OutputBar.Visible = true;
wnds = shell.windows;
for( i = 1; i <= wnds.Count; i++ ) {
	wnd = wnds.Item( i );
	if( wnd.Visible && wnd.Caption != "" ) {
		OutputBar.writeln( wnd.Caption );
	}
}
```

## 版本

支持 EmEditor 7.00 或之后的版本。
