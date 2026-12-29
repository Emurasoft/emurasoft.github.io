# StartOfDocument メソッド (Selection オブジェクト)

カーソル位置を文書の最初に移動します。

### \[JavaScript\]

```javascript
document.selection.StartOfDocument( [ bExtend ] );
```

### \[VBScript\]

```vbscript
document.selection.StartOfDocument [ bExtend ]
```

## 引数

`bExtend`

省略可能。選択範囲を解除するかどうかを指定します。省略すると、選択範囲を解除して移動します。

## 例

### \[JavaScript\]

次の例では、文書の先頭に 1 行を挿入します。

```javascript
document.selection.StartOfDocument();
document.writeln( "Title" );
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
