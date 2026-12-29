# Valid プロパティ (Window オブジェクト)

ウィンドウのハンドルが有効かどうかを返します。

### \[JavaScript\]

```javascript
b = wnd.Valid;
```

### \[VBScript\]

```vbscript
b = wnd.Valid
```

## 例

### \[JavaScript\]

次の例では、ウィンドウがまだ存在するかどうかを調べます。

```javascript
wnd = shell.FindWindow( "EmEditorMainFrame3", "" );
Sleep( 1000 );
if( wnd && wnd.Valid ) {
	alert( "The window is still open." );
}
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
