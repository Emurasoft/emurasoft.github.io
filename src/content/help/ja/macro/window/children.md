# Children プロパティ (Window オブジェクト)

子ウィンドウを表現する [Windows コレクション](../windows/index) を返します。

### \[JavaScript\]

```javascript
wnds = wnd.Children;
```

### \[VBScript\]

```vbscript
Set wnds = wnd.Children
```

## 解説

このコレクションには、直接の子ウィンドウだけでなく、すべての子孫ウィンドウが含まれます。

## 例

### \[JavaScript\]

次の例では、EmEditor のウィンドウの中にあるウィンドウのクラス名の一覧を表示します。

```javascript
OutputBar.Visible = true;
wnds = Window.Children;
for( i = 1; i <= wnds.Count; i++ ) {
	OutputBar.writeln( wnds.Item( i ).ClassName );
}
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
