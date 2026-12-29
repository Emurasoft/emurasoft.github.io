# Paste メソッド (Selection オブジェクト)

クリップボードの中身をカーソル位置に貼り付けます。

### \[JavaScript\]

```javascript
document.selection.Paste( [ nFlags ] );
```

### \[VBScript\]

```vbscript
document.selection.Paste [ nFlags ]
```

## 引数

`nFlags`

省略可能。次の値の組み合わせを指定します。

|     |     |
| --- | --- |
| eeCopyUnicode | Unicode で貼り付けます (既定)。 |
| eeCopyQuotes | 引用マークを付けて貼り付けます。 |
| eeCopyNL | 改行コードを付けて貼り付けます。 |
| eeCopySystemDefault | [システム既定のエンコード](../../glossary/systemdefaultencoding) で貼り付けます。他の値と組み合わせることはできません。 |

## 例

### \[JavaScript\]

次の例では、クリップボードの文字列を文書の末尾に貼り付けます。

```javascript
document.selection.EndOfDocument();
document.selection.Paste();
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
