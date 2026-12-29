# Remove メソッド (CsvList コレクション)

CSV フォーマットを一覧から削除します。

### \[JavaScript\]

```javascript
list.Remove( Index );
```

### \[VBScript\]

```vbscript
list.Remove Index
```

## パラメーター

`Index`

アイテムのインデックスを 1 から始まる整数として指定します。

## 解説

この変更は、コレクションが Editor オブジェクトの [`CsvList` プロパティ](../editor/csv_list)に代入されたときにだけ保存されます。

## 例

### \[JavaScript\]

次の例では、最後の CSV フォーマットを削除します。

```javascript
csvs = editor.CsvList;
csvs.Remove( csvs.Count );
editor.CsvList = csvs;
```

## バージョン

EmEditor Professional Version 19.4 以上で利用できます。
