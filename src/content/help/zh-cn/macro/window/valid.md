# Valid 属性 (Window 对象)

返回是否窗口句柄还有效。

### \[JavaScript\]

```javascript
b = wnd.Valid;
```

### \[VBScript\]

```vbscript
b = wnd.Valid
```

## 示例

### \[JavaScript\]

下面的示例检查窗口是否仍然存在。

```javascript
wnd = shell.FindWindow( "EmEditorMainFrame3", "" );
Sleep( 1000 );
if( wnd && wnd.Valid ) {
	alert( "The window is still open." );
}
```

## 版本

支持 EmEditor 7.00 或之后的版本。
