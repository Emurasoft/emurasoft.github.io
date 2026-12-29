# Insert メソッド (CsvList コレクション)

CSV フォーマットのコピーを、一覧の指定した位置に挿入します。

### \[JavaScript\]

```javascript
list.Insert( Index, obj );
```

### \[VBScript\]

```vbscript
list.Insert Index, obj
```

## パラメーター

`Index`

アイテムのインデックスを 1 から始まる整数として指定します。先頭に挿入するには 1 を、末尾に追加するには `Count` + 1 を指定します。

`obj`

[`Csv` オブジェクト](../csv/index) を指定します。オブジェクトのコピーが挿入されます。他のオブジェクトを指定すると、エラーが発生します。

## バージョン

EmEditor Professional Version 19.4 以上で利用できます。
