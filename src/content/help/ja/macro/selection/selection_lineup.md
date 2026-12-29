# LineUp メソッド (Selection オブジェクト)

カーソル位置を上に指定した行数だけ移動します。

### \[JavaScript\]

```javascript
document.selection.LineUp( [ bExtend [, nCount ] ] );
```

### \[VBScript\]

```vbscript
document.selection.LineUp [ bExtend [, nCount ] ]
```

## 引数

`bExtend`

省略可能。選択範囲を解除するかどうかを指定します。省略すると、選択範囲を解除して移動します。

`nCount`

省略可能。上に移動する行数を指定します。省略すると、1 行だけ上に移動します。0 より小さい数を指定すると、 [LineDown メソッド](selection_linedown) のように動作します。0 を指定すると、1 を指定したように動作します。

## 例

### \[JavaScript\]

次の例では、カーソルを上の行に移動します。

```javascript
document.selection.EndOfDocument();
document.selection.LineUp();
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
