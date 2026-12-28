# Sum プロパティ (Selection オブジェクト)

選択範囲に含まれる数の合計を取得します。

### \[JavaScript\]

```javascript
v = document.selection.Sum;
```

### \[VBScript\]

```vbscript
v = document.selection.Sum
```

## 例

### \[JavaScript\]

次の例では、3 列目の合計と平均を表示します。

```javascript
document.selection.SelectColumn( 3 );
alert( document.selection.Sum + " / " + document.selection.Average );
```

## バージョン

EmEditor Professional Version 21.5 以上で利用できます。
