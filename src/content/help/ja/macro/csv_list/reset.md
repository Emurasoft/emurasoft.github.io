# Reset メソッド (CsvList コレクション)

CSV フォーマットの一覧を既定の状態に戻します。

### \[JavaScript\]

```javascript
list.Reset();
```

### \[VBScript\]

```vbscript
list.Reset
```

## 解説

この変更は、コレクションが Editor オブジェクトの [`CsvList` プロパティ](../editor/csv_list) に代入されたときにだけ保存されます。

## 例

### \[JavaScript\]

次の例では、EmEditor の CSV フォーマットを既定の状態に戻します。

```javascript
csvs = editor.CsvList;
csvs.Reset();
editor.CsvList = csvs;
```

## バージョン

EmEditor Professional Version 19.4 以上で利用できます。
