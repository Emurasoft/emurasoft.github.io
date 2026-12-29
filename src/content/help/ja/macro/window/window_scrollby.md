# scrollBy メソッド (Window オブジェクト)

スクロール バーを指定する差分だけ移動します。

### \[JavaScript\]

```javascript
scrollBy( dx, dy );
```

### \[VBScript\]

```vbscript
scrollBy dx, dy
```

## パラメーター

`dx`

水平方向に移動する桁数を指定します。

`dy`

垂直方向に移動する行数を指定します。

## 解説

Window オブジェクトが EmEditor のウィンドウでない場合は、エラーが発生します。

## 例

### \[JavaScript\]

次の例では、下に 10 行スクロールします。カーソルは移動しません。

```javascript
scrollBy( 0, 10 );
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
