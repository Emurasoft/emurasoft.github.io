# FindWindow メソッド (Shell オブジェクト)

クラス名またはウィンドウ タイトルでトップ レベルの [Window オブジェクト](../window/index) を検索します。

### \[JavaScript\]

```javascript
wnd = shell.FindWindow( strClass, strCaption );
```

### \[VBScript\]

```vbscript
Set wnd = shell.FindWindow( strClass, strCaption )
```

## パラメーター

`strClass`

ウィンドウのクラス名を指定します。このパラメーターが空なら、すべてのクラス名が一致します。

`strCaption`

ウィンドウ名 （タイトル） を指定します。 このパラメーターが空なら、すべてのウィンドウ名が一致します。

## 解説

一致するウィンドウがない場合、このメソッドは null (VBScript では Nothing) を返します。

## 例

### \[JavaScript\]

```javascript
wnd = shell.FindWindow( "", "Calculator" );
wnd.SetForeground();
```

### \[VBScript\]

```vbscript
Set wnd = shell.FindWindow( "", "Calculator" )
wnd.SetForeground
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
