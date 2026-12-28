# Csv オブジェクト

このオブジェクトには、CSV フォーマットの設定が含まれています。現在の文書のフォーマットを取得するには、`document.Csv` を使用します。ほかのフォーマットを取得するには、[`CsvList` コレクション](../csv_list/index)を使用します。[CSV を処理する (チュートリアル)](../tutorial/tutorial_csv)も参照してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`AllowDelimiter`](allow_delimiter) | \[カスタマイズ\] ダイアログ ボックスの [\[CSV\] ページ](../../dlg/customize/csv/index) の \[引用符内の区切り文字を許可\] チェック ボックス に相当します。 |
| [`AllowNL`](allow_nl) | \[カスタマイズ\] ダイアログ ボックスの [\[CSV\] ページ](../../dlg/customize/csv/index) の \[引用符内の改行コードを許可\] チェック ボックス に相当します。 |
| [`Delimiter`](delimiter) | 現在の Csv オブジェクトの区切り文字を取得、または設定します。 |
| [`EnableTitle`](enable_title) | \[カスタマイズ\] ダイアログ ボックスの [\[CSV\] ページ](../../dlg/customize/csv/index) の \[ツール バー ボタンのタイトル\] チェック ボックス に相当します。 |
| [`Escape`](escape) | \[カスタマイズ\] ダイアログ ボックスの [\[CSV\] ページ](../../dlg/customize/csv/index) の \[エスケープ文字を使用\] チェック ボックス に相当します。 |
| [`FirstDetectLine`](first_detect_line) | \[カスタマイズ\] ダイアログ ボックスの [\[CSV\] ページ](../../dlg/customize/csv/index) の \[検出する最初の行\] テキスト ボックス に相当します。 |
| [`Heading`](heading) | \[カスタマイズ\] ダイアログ ボックスの [\[CSV\] ページ](../../dlg/customize/csv/index) の \[列ヘディング\] テキスト ボックス に相当します。 |
| [`LinesCell`](lines_cell) | \[カスタマイズ\] ダイアログ ボックスの [\[CSV\] ページ](../../dlg/customize/csv/index) の \[セル内の最大改行数\] テキスト ボックス に相当します。 |
| [`MaxDetectLines`](max_detect_lines) | \[カスタマイズ\] ダイアログ ボックスの [\[CSV\] ページ](../../dlg/customize/csv/index) の \[検出最大行数\] テキスト ボックス に相当します。 |
| [`MinDetectDelimiter`](min_detect_delimiter) | \[カスタマイズ\] ダイアログ ボックスの [\[CSV\] ページ](../../dlg/customize/csv/index) の \[検出最小区切り文字数\] テキスト ボックス に相当します。 |
| [`Name`](name) | 現在の Csv オブジェクトの名前を取得、または設定します。 |
| [`QuotationMark`](quotation_mark) | 現在の Csv オブジェクトの引用符文字を取得、または設定します。 |
| [`RowHeading`](row_heading) | \[カスタマイズ\] ダイアログ ボックスの [\[CSV\] ページ](../../dlg/customize/csv/index) の \[行ヘディング\] テキスト ボックス に相当します。 |
| [`Title`](title) | \[カスタマイズ\] ダイアログ ボックスの [\[CSV\] ページ](../../dlg/customize/csv/index) の \[ツール バー ボタンのタイトル\] テキスト ボックス に相当します。 |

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
