# FindWindow メソッド (Window オブジェクト)

クラス名またはウィンドウ タイトルで子の [Window オブジェクト](index) を検索します。

### \[JavaScript\]

```javascript
wndChild = wnd.FindWindow( strClass, strCaption );
```

### \[VBScript\]

```vbscript
Set wndChild = wnd.FindWindow( strClass, strCaption )
```

## パラメーター

`strClass`

ウィンドウのクラス名を指定します。このパラメーターが空なら、すべてのクラス名が一致します。

`strCaption`

ウィンドウ名 （タイトル） を指定します。 このパラメーターが空なら、すべてのウィンドウ名が一致します。

## 解説

このメソッドは、ウィンドウの直接の子ウィンドウだけを検索します。一致する子ウィンドウがない場合は、エラーが発生します。

## 例

### \[JavaScript\]

```javascript
wnd = FindWindow( "EmEditorView", "" );
alert( wnd.Caption );
```

### \[VBScript\]

```vbscript
Set wnd = FindWindow( "EmEditorView", "" )
alert wnd.Caption
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
