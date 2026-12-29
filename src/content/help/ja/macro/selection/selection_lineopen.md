# LineOpen メソッド (Selection オブジェクト)

行と行の間に改行コードを挿入して空けます。

### \[JavaScript\]

```javascript
document.selection.LineOpen( [ bAbove ] );
```

### \[VBScript\]

```vbscript
document.selection.LineOpen [ bAbove ]
```

## 引数

`bAbove`

省略可能。True を指定すると、現在行の上に改行コードを挿入します。False を指定すると、現在行の下に改行コードを挿入します。省略すると、False
を指定することになります。

## 例

### \[JavaScript\]

次の例では、カーソルのある行の上に空の行を挿入します。

```javascript
document.selection.LineOpen( true );
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
