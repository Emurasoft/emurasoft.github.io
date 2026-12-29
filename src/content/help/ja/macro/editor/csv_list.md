# CsvList プロパティ (Editor オブジェクト)

[`CsvList` コレクション](../csv_list/index) を取得、または設定します。

### \[JavaScript\]

```javascript
csvs = editor.CsvList;
editor.CsvList = csvs;
```

### \[VBScript\]

```vbscript
Set csvs = editor.CsvList
editor.CsvList = csvs
```

## 解説

設定するオブジェクトは、このプロパティから取得した CsvList コレクションである必要があります。他のオブジェクトを指定すると、エラーが発生します。

## 例

### \[JavaScript\]

次の例では、CSV フォーマットの数を表示します。

```javascript
alert( editor.CsvList.Count );
```

## バージョン

EmEditor Professional Version 19.4 以上で利用できます。
