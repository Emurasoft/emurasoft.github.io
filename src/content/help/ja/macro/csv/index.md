# Csv オブジェクト

このオブジェクトには、CSV フォーマットの設定が含まれています。現在の文書のフォーマットを取得するには、`document.Csv` を使用します。ほかのフォーマットを取得するには、[`CsvList` コレクション](../csv_list/index)を使用します。[CSV を処理する (チュートリアル)](../tutorial/tutorial_csv)も参照してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`AllowDelimiter`](allow_delimiter) | 引用符で囲まれたセルに、区切り文字を含めることができるかどうかを指定します。 |
| [`AllowNL`](allow_nl) | 引用符で囲まれたセルに、改行コードを含めることができるかどうかを指定します。 |
| [`Delimiter`](delimiter) | 現在の Csv オブジェクトの区切り文字を取得、または設定します。 |
| [`EnableTitle`](enable_title) | CSV フォーマットのツール バー ボタンに、[`Title`](title) プロパティの文字列を表示するかどうかを指定します。 |
| [`Escape`](escape) | 前に円記号 (バックスラッシュ) がある区切り文字を、通常の文字として扱うかどうかを指定します。 |
| [`FirstDetectLine`](first_detect_line) | ファイルがこの CSV フォーマットかどうかを調べる時に、最初に確認する行を指定します。 |
| [`Heading`](heading) | 先頭の何行を列ヘディングにするかを指定します。 |
| [`LinesCell`](lines_cell) | 1 つのセルに含めることができる改行コードの数を指定します。[`AllowNL`](allow_nl) プロパティが true の場合にだけ使用されます。 |
| [`MaxDetectLines`](max_detect_lines) | ファイルがこの CSV フォーマットかどうかを調べる時に、確認する行数を指定します。 |
| [`MinDetectDelimiter`](min_detect_delimiter) | この CSV フォーマットとして検出するために、各行に必要な区切り文字の最小の数を指定します。 |
| [`Name`](name) | 現在の Csv オブジェクトの名前を取得、または設定します。 |
| [`QuotationMark`](quotation_mark) | 現在の Csv オブジェクトの引用符文字を取得、または設定します。 |
| [`RowHeading`](row_heading) | 左端の何列を行ヘディングにするかを指定します。 |
| [`Title`](title) | CSV フォーマットのツール バー ボタンに表示する文字列を指定します。 |

## 解説

`Csv` オブジェクトのプロパティに対する変更は、そのコレクションが Editor オブジェクトの [`CsvList` プロパティ](../editor/csv_list) に代入されたときにだけ保存されます (例: `editor.CsvList = csvs;`)。

## 例

### \[JavaScript\]

次の例では、現在の文書の CSV フォーマットの設定を表示します。

```javascript
mycsv = document.Csv;
alert( mycsv.Name + "\r\n" + mycsv.Delimiter + "\r\n" + mycsv.Heading );
```

## バージョン

EmEditor Professional Version 15.2 以上で利用できます。

```{toctree}
:hidden:
:maxdepth: 1
allow_delimiter
allow_nl
delimiter
enable_title
escape
first_detect_line
heading
lines_cell
max_detect_lines
min_detect_delimiter
name
quotation_mark
row_heading
title
```
