# DeleteColumn メソッド (Document オブジェクト)

CSV モードで指定された列を削除します。

### \[JavaScript\]

```javascript
document.DeleteColumn( iColumn1, [ iColumn2 ] );
```

### \[VBScript\]

```vbscript
document.DeleteColumn iColumn1, [ iColumn2 ]
```

## パラメーター

`iColumn1`

削除する最初の列を指定します。列の番号は 1 から始まります。

`iColumn2`

削除する最後の列を指定します。省略すると iColumn1 で指定された 1列のみが削除されます。

## 例

次の例は、3列目から5列目を削除します。

### \[JavaScript\]

```javascript
document.DeleteColumn( 3, 5 );
```

### \[VBScript\]

```vbscript
document.DeleteColumn 3, 5
```

## バージョン

EmEditor Professional Version 21.0 以上で利用できます。
