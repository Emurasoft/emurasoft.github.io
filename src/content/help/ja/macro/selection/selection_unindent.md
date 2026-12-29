# UnIndent メソッド (Selection オブジェクト)

選択範囲の逆インデントを行います。

### \[JavaScript\]

```javascript
document.selection.UnIndent( [ nCount ] );
```

### \[VBScript\]

```vbscript
document.selection.UnIndent [ nCount ]
```

## 引数

`nCount`

省略可能。逆インデントする回数を指定します。省略すると、1 個の Tab 分だけ逆インデントします。0 より小さい数を指定すると、 [Indent メソッド](selection_indent) のように動作します。0 を指定すると、1 を指定したように動作します。

## 例

### \[JavaScript\]

次の例では、文書全体のインデントを 1 段階減らします。

```javascript
document.selection.SelectAll();
document.selection.UnIndent();
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
