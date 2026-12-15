# CsvList コレクション

CsvList コレクションは [Csv オブジェクト](../csv/index) のコレクションを提供します。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`Count`](count) | Csv オブジェクトの数を取得します。 |
| [`Item`](item) | 指定したインデックスの [Csv オブジェクト](../csv/index) を取得します。 |

## メソッド

| メソッド | 説明 |
| --- | --- |
| [`Add`](add) | アイテムを追加します。 |
| [`Insert`](insert) | アイテムを挿入します。 |
| [`Remove`](remove) | アイテムを削除します。 |
| [`Reset`](reset) | コレクションをリセットします。 |

## 解説

コレクションに対する変更は、その `Csv` オブジェクトのプロパティに対する変更も含めて、コレクションが Editor オブジェクトの [`CsvList` プロパティ](../editor/csv_list) に代入されたときにだけ保存されます (例: `editor.CsvList = csvs;`)。

## 例

### \[JavaScript\]

```javascript
csvs = new Enumerator( editor.CsvList );
for( ; !csvs.atEnd(); csvs.moveNext() ){
item = csvs.item();
alert( item.Name );
}
```

### \[VBScript\]

```vbscript
For Each item In editor.CsvList
alert item.Name
Next
```

## バージョン

EmEditor Professional Version 19.4 以上で利用できます。

```{toctree}
:hidden:
:maxdepth: 1
add
count
insert
item
remove
reset
```
