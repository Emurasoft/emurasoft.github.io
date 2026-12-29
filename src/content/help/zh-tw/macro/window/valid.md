# Valid 屬性 (Window 物件)

返回視窗控制代碼是否有效。

### \[JavaScript\]

```javascript
b = wnd.Valid;
```

### \[VBScript\]

```vbscript
b = wnd.Valid
```

## 範例

### \[JavaScript\]

以下範例會查看視窗是否仍然存在。

```javascript
wnd = shell.FindWindow( "EmEditorMainFrame3", "" );
Sleep( 1000 );
if( wnd && wnd.Valid ) {
	alert( "The window is still open." );
}
```

## 版本

支援 EmEditor 7.00 或之後的版本。
