# Add メソッド (CsvList コレクション)

CSV フォーマットを一覧の最後に追加します。

### \[JavaScript\]

```javascript
list.Add( strName, strDelimiter );
```

### \[VBScript\]

```vbscript
list.Add strName, strDelimiter
```

## パラメーター

`strName`

追加するアイテムの名前を指定します。名前は 1 ～ 39 文字にする必要があります。

`strDelimiter`

区切り文字を指定します。区切り文字は 1 ～ 39 文字にする必要があります。

## 解説

コレクションには最大 64 個のアイテムを含めることができます。

この変更は、コレクションが Editor オブジェクトの [`CsvList` プロパティ](../editor/csv_list)に代入されたときにだけ保存されます。

## 例

### \[JavaScript\]

次の例では、縦線で区切る CSV フォーマットを追加します。

```javascript
csvs = editor.CsvList;
csvs.Add( "Vertical bar", "|" );
editor.CsvList = csvs;
```

## バージョン

EmEditor Professional Version 19.4 以上で利用できます。
