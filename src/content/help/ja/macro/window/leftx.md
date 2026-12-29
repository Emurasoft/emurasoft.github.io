# LeftX プロパティ (Window オブジェクト)

指定したウィンドウの水平方向の位置をピクセル単位で返すか、または設定します。

### \[JavaScript\]

```javascript
x = wnd.LeftX;
wnd.LeftX = x;
```

### \[VBScript\]

```vbscript
x = wnd.LeftX
wnd.LeftX = x
```

## 解説

取得する位置はスクリーン座標です。子ウィンドウに設定する場合は、親ウィンドウのクライアント領域を基準とする位置を指定します。

## 例

### \[JavaScript\]

次の例では、EmEditor のウィンドウを画面の左端に移動します。

```javascript
Window.LeftX = 0;
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
