# NewLine メソッド (Selection オブジェクト)

カーソル位置に指定した数の改行コードを挿入します。

### \[JavaScript\]

```javascript
document.selection.NewLine( [ nCount ] );
```

### \[VBScript\]

```vbscript
document.selection.NewLine [ nCount ]
```

## 引数

`nCount`

省略可能。挿入する改行コードの数を指定します。省略すると 1 を指定することになります。

## 例

### \[JavaScript\]

次の例では、2 つの改行コードを挿入します。

```javascript
document.selection.NewLine( 2 );
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
