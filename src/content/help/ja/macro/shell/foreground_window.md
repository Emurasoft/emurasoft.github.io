# ForegroundWindow プロパティ (Shell オブジェクト)

現在のフォアグラウンド ウィンドウを取得します。

### \[JavaScript\]

```javascript
wnd = shell.ForegroundWindow;
```

### \[VBScript\]

```vbscript
Set wnd = shell.ForegroundWindow
```

## 例

### \[JavaScript\]

```javascript
wnd = shell.ForegroundWindow;
str = wnd.Caption;
alert( str );
```

### \[VBScript\]

```vbscript
Set wnd = shell.ForegroundWindow
str = wnd.Caption
alert str
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
