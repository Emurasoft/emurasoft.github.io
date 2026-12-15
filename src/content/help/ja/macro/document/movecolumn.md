# MoveColumn メソッド (Document オブジェクト)

CSV モードで指定された列を移動またはコピーします。

### \[JavaScript\]

```javascript
document.MoveColumn( iColumn1, iColumn2, iColumnTo [ , nFlags ] );
```

### \[VBScript\]

```vbscript
document.MoveColumn iColumn1, iColumn2, iColumnTo [ , nFlags ]
```

## パラメーター

`iColumn1`

移動またはコピーする最初の列を指定します。列の番号は 1 から始まります。

`iColumn2`

移動またはコピーする最後の列を指定します。

`iColumnTo`

どの列の前に移動またはコピーするかを指定します。

`nFlags`

次の値のいずれかを指定することができます。省略すると、eeColumnMove が使用されます。

| 値 | 意味 |
| --- | --- |
| eeColumnMove | `iColumn1` から `iColumn2` までの列を `iColumnTo` の前に移動します。 |
| eeColumnCopy | `iColumn1` から `iColumn2` までの列を `iColumnTo` の前にコピーします。 |

## 例

次の例は、3列目を左端に移動します。

### \[JavaScript\]

```javascript
document.MoveColumn( 3, 3, 1 );
```

### \[VBScript\]

```vbscript
document.MoveColumn 3, 3, 1
```

## バージョン

EmEditor Professional Version 19.7 以上で利用できます。
