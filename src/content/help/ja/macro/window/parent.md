# Parent プロパティ (Window オブジェクト)

親の Window オブジェクトを返します。

### \[JavaScript\]

```javascript
w = wnd.Parent;
```

### \[VBScript\]

```vbscript
Set w = wnd.Parent
```

## 解説

このプロパティは読み取り専用です。ウィンドウに親ウィンドウがない場合、このプロパティは null (VBScript では Nothing) を返します。

## 例

### \[JavaScript\]

次の例では、文書を表示する領域を含むウィンドウのタイトルを表示します。

```javascript
wnd = Window.FindWindow( "EmEditorView", "" );
alert( wnd.Parent.Caption );
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
