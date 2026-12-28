# SelectColumn メソッド (Selection オブジェクト)

CSV モードで指定された列を選択します。

### \[JavaScript\]

```javascript
document.selection.SelectColumn( iColumn [, iColumn2 [, nFlags ] ] );
```

### \[VBScript\]

```vbscript
document.selection.SelectColumn iColumn [, iColumn2 [, nFlags ] ]
```

## 引数

`iColumn`

選択する最初の列の 1 から始まるインデックスを指定します。

`iColumn2`

省略可能。選択する最後の列の 1 から始まるインデックスを指定します。0 を指定するか省略すると、 `iColumn` の列だけが選択されます。

`nFlags`

省略可能。0 または次の値を指定します。

|     |     |
| --- | --- |
| eeNoHeadings | 選択範囲からヘディングを除外します。 |

## 戻り値

戻り値はありません。

## 例

### \[JavaScript\]

次の例では、CSV 文書の 1 列目と 2 列目を選択します。

```javascript
document.selection.SelectColumn( 1, 2 );
```

## バージョン

EmEditor Professional Version 21.0 以上で利用できます。
