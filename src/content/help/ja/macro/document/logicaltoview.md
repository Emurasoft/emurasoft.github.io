# LogicalToView メソッド (Document オブジェクト)

論理座標を表示座標に変換し、 [`Point` オブジェクト](../point/index) で位置を取得します。

### \[JavaScript\]

```javascript
point = document.LogicalToView( x, y );
```

### \[VBScript\]

```vbscript
Set point = document.LogicalToView( x, y )
```

## パラメーター

`x`

1 を基底とする水平方向 (文字) の位置を指定します。

`y`

1 を基底とする垂直方向 (行) の位置を指定します。

## 例

### \[JavaScript\]

```javascript
point = document.LogicalToView( 10, 1 );
x = point.x;
y = point.y;
```

### \[VBScript\]

```vbscript
Set point = document.LogicalToView( 10, 1 )
x = point.x
y = point.y
```

## バージョン

EmEditor Professional Version 17.0 以上で利用できます。
