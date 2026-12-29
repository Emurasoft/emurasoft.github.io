# EndOfDocument メソッド (Selection オブジェクト)

カーソル位置を文書の最後に移動します。

### \[JavaScript\]

```javascript
document.selection.EndOfDocument( [ bExtend ] );
```

### \[VBScript\]

```vbscript
document.selection.EndOfDocument [ bExtend ]
```

## 引数

`bExtend`

省略可能。選択範囲を解除するかどうかを指定します。省略すると、選択範囲を解除して移動します。

## 例

### \[JavaScript\]

次の例では、文書の末尾に 1 行を追加します。

```javascript
document.selection.EndOfDocument();
document.writeln( "The end" );
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
