# ViewToLogical メソッド (Document オブジェクト)

表示座標を論理座標に変換し、 [`Point` オブジェクト](../point/index) で位置を取得します。

### \[JavaScript\]

```javascript
point = document.ViewToLogical( x, y );
```

### \[VBScript\]

```vbscript
Set point = document.ViewToLogical( x, y )
```

## パラメーター

`x`

1 を基底とする水平方向 (文字) の位置を指定します。

`y`

1 を基底とする垂直方向 (行) の位置を指定します。

## 例

### \[JavaScript\]

```javascript
point = document.ViewToLogical( 10, 1 );
x = point.x;
y = point.y;
```

### \[VBScript\]

```vbscript
Set point = document.ViewToLogical( 10, 1 )
x = point.x
y = point.y
```

## バージョン

EmEditor Professional Version 17.0 以上で利用できます。
