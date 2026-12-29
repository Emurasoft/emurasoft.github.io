# WordRight メソッド (Selection オブジェクト)

カーソル位置を右に指定した単語数だけ移動します。

### \[JavaScript\]

```javascript
document.selection.WordRight( [ bExtend [, nCount ] ] );
```

### \[VBScript\]

```vbscript
document.selection.WordRight [ bExtend [, nCount ] ]
```

## 引数

`bExtend`

省略可能。選択範囲を解除するかどうかを指定します。省略すると、選択範囲を解除して移動します。

`nCount`

省略可能。右に移動する単語数を指定します。省略すると、1 単語だけ右に移動します。0 より小さい数を指定すると、 [WordLeft メソッド](selection_wordleft) のように動作します。0 を指定すると、1 を指定したように動作します。

## 例

### \[JavaScript\]

次の例では、カーソルの右の単語を削除します。

```javascript
document.selection.WordRight( true );
document.selection.Delete();
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
