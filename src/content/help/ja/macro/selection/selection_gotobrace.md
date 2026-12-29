# GoToBrace メソッド (Selection オブジェクト)

対応する括弧へ移動します。

### \[JavaScript\]

```javascript
document.selection.GoToBrace( [ bExtend ] );
```

### \[VBScript\]

```vbscript
document.selection.GoToBrace [ bExtend ]
```

## 引数

`bExtend`

省略可能。選択範囲を解除するかどうかを指定します。省略すると、選択範囲を解除して移動します。

## 例

### \[JavaScript\]

次の例では、カーソル位置の括弧から対応する括弧までの文字列を選択します。

```javascript
document.selection.GoToBrace( true );
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
