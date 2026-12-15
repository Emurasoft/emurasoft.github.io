# ForegroundWindow 屬性 (Shell 對象)

檢索目前置前視窗。

### \[JavaScript\]

```javascript
wnd = shell.ForegroundWindow;
```

### \[VBScript\]

```vbscript
Set wnd = shell.ForegroundWindow
```

## 範例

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

## 版本

支援 EmEditor 7.00 或之後的版本。
