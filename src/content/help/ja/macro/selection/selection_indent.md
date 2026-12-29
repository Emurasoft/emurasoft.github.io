# Indent メソッド (Selection オブジェクト)

選択範囲をインデントします。

### \[JavaScript\]

```javascript
document.selection.Indent( [ nCount ] );
```

### \[VBScript\]

```vbscript
document.selection.Indent [ nCount ]
```

## 引数

`nCount`

省略可能。インデントする回数を指定します。省略すると、1 個の Tab 分だけインデントします。0 より小さい数を指定すると、 [UnIndent メソッド](selection_unindent) のように動作します。0 を指定すると、1 を指定したように動作します。

## 例

### \[JavaScript\]

次の例では、文書全体をインデントします。

```javascript
document.selection.SelectAll();
document.selection.Indent();
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
