# Visible プロパティ (Window オブジェクト)

ウィンドウが表示されている状態かどうかを返します。

### \[JavaScript\]

```javascript
b = wnd.Visible;
```

### \[VBScript\]

```vbscript
b = wnd.Visible
```

## 例

### \[JavaScript\]

次の例では、すべてのプログラムの表示されているウィンドウのタイトルを、アウトプット バーに表示します。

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

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
