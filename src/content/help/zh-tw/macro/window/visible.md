# Visible 屬性 (Window 物件)

返回視窗是否可見。

### \[JavaScript\]

```javascript
b = wnd.Visible;
```

### \[VBScript\]

```vbscript
b = wnd.Visible
```

## 範例

### \[JavaScript\]

以下範例會在輸出列中顯示所有程式的可見視窗標題。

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

支援 EmEditor 7.00 或之後的版本。
