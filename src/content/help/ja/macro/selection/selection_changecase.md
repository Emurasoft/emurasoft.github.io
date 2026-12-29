# ChangeCase メソッド (Selection オブジェクト)

選択されたテキストの大文字と小文字を変換します。

### \[JavaScript\]

```javascript
document.selection.ChangeCase( nFlags );
```

### \[VBScript\]

```vbscript
document.selection.ChangeCase nFlags
```

## パラメーター

`nFlags`

次の中から選択して指定します。

|     |     |
| --- | --- |
| eeCaseLowerCase | 大文字を小文字に変換します。 |
| eeCaseUpperCase | 小文字を大文字に変換します。 |
| eeCaseCapitalize | 単語の最初の文字を大文字に変換します (EmEditor Professional Version 4.10 以上のみ)。 |

## 例

### \[JavaScript\]

次の例では、文書の各単語の先頭の文字を大文字に変換します。

```javascript
document.selection.SelectAll();
document.selection.ChangeCase( eeCaseCapitalize );
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
