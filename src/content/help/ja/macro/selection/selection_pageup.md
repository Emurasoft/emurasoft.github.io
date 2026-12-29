# PageUp メソッド (Selection オブジェクト)

カーソル位置を上に指定したページ数だけ移動します。

### \[JavaScript\]

```javascript
document.selection.PageUp( [ bExtend [, nCount ] ] );
```

### \[VBScript\]

```vbscript
document.selection.PageUp [ bExtend [, nCount ] ]
```

## 引数

`bExtend`

省略可能。選択範囲を解除するかどうかを指定します。省略すると、選択範囲を解除して移動します。

`nCount`

省略可能。上に移動するページ数を指定します。省略すると、1 ページだけ上に移動します。0 より小さい数を指定すると、 [PageDown メソッド](selection_pagedown) のように動作します。0 を指定すると、1 を指定したように動作します。

## 例

### \[JavaScript\]

次の例では、カーソルから 1 ページ上までの文字列を選択します。

```javascript
document.selection.PageUp( true );
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
