# Copy メソッド (Selection オブジェクト)

選択範囲のテキストをクリップボードにコピーします。

### \[JavaScript\]

```javascript
document.selection.Copy( [ nFlags ] );
```

### \[VBScript\]

```vbscript
document.selection.Copy [ nFlags ]
```

## 引数

`nFlags`

省略可能。次の値のいずれかを指定します。

|     |     |
| --- | --- |
| eeCopyUnicode | Unicode でコピーします (既定)。 |
| eeCopyQuotes | 引用マークを付けてコピーします。 |

## 例

### \[JavaScript\]

次の例では、文書全体をクリップボードにコピーします。

```javascript
document.selection.SelectAll();
document.selection.Copy();
document.selection.Collapse();
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
