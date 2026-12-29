# scrollTo メソッド (Window オブジェクト)

スクロール バーを指定する位置に移動します。

### \[JavaScript\]

```javascript
scrollTo( x, y);
```

### \[VBScript\]

```vbscript
scrollTo x, y
```

## パラメーター

`x`

水平方向の移動先の桁を 1 から始まる整数で指定します。

`y`

垂直方向の移動先の行を 1 から始まる整数で指定します。

## 解説

Window オブジェクトが EmEditor のウィンドウでない場合は、エラーが発生します。

## 例

### \[JavaScript\]

次の例では、文書の先頭を表示します。カーソルは移動しません。

```javascript
scrollTo( 1, 1 );
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
