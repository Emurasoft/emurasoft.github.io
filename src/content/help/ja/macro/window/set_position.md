# SetPosition メソッド (Window オブジェクト)

ウィンドウのサイズと位置を設定します。

### \[JavaScript\]

```javascript
wnd.SetPosition( x, y, width, height );
```

### \[VBScript\]

```vbscript
wnd.SetPosition x, y, width, height
```

## パラメーター

`x`

ウィンドウの水平方向の位置をピクセル単位で指定します。

`y`

ウィンドウの垂直方向の位置をピクセル単位で指定します。

`width`

ウィンドウの幅をピクセル単位で指定します。

`height`

ウィンドウの高さをピクセル単位で指定します。

## 解説

位置はスクリーン座標で指定します。子ウィンドウの場合は、親ウィンドウのクライアント領域を基準とする位置を指定します。

## 例

### \[JavaScript\]

次の例では、EmEditor のウィンドウを画面の左上に移動し、サイズを変更します。

```javascript
Window.SetPosition( 0, 0, 1200, 800 );
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
