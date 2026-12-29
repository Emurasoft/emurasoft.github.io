# hWnd プロパティ (Window オブジェクト)

ウィンドウのハンドル値を取得するか、または設定します。

### \[JavaScript\]

```javascript
h = wnd.hWnd;
wnd.hWnd = h;
```

### \[VBScript\]

```vbscript
h = wnd.hWnd
wnd.hWnd = h
```

## 例

### \[JavaScript\]

次の例では、EmEditor のウィンドウのハンドルを、Spy++ などのプログラムの表示と同じ 16 進数で表示します。

```javascript
alert( Number( Window.hWnd ).toString( 16 ) );
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
