# Average プロパティ (Selection オブジェクト)

選択範囲に含まれる数の平均を取得します。すべての数が整数の場合、平均は小数部分を切り捨てた整数になります。選択範囲に数が含まれていない場合は、0 を返します。

### \[JavaScript\]

```javascript
v = document.selection.Average;
```

### \[VBScript\]

```vbscript
v = document.selection.Average
```

## 例

### \[JavaScript\]

次の例では、3 列目の平均を表示します。

```javascript
document.selection.SelectColumn( 3 );
alert( document.selection.Average );
```

## バージョン

EmEditor Professional Version 21.5 以上で利用できます。
