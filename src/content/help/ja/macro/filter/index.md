# Filter オブジェクト

このオブジェクトは、フィルターの条件の 1 つを表します。取得するには、[`Filters` コレクション](../filters/index)を使用します。[必要な行だけを表示する (チュートリアル)](../tutorial/tutorial_filter)も参照してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`Begin`](begin) | 各行の検索する部分の、最初の文字の位置を指定します。行の最初の文字は 1 です。値が 0 の場合は、各行の末尾の文字だけが検索され、[`End`](end) には、検索する文字数に 1 を加えた値を指定します。[`Column`](column) プロパティが -1 の場合にだけ使用されます。 |
| [`Column`](column) | 検索する場所を指定します。CSV の列を検索する場合は列番号、行全体を検索する場合は 0、[`Begin`](begin) プロパティと [`End`](end) プロパティの間の部分を検索する場合は -1 を指定します。 |
| [`Enabled`](enabled) | このフィルターが有効かどうかを指定します。 |
| [`End`](end) | 各行の検索する部分の、次の文字の位置を指定します。行末まで検索する場合は 0 を指定します。指定した位置の文字は検索されません。[`Column`](column) プロパティが -1 の場合にだけ使用されます。 |
| [`ExFlags`](exflags) | フラグを組み合わせて指定します。 |
| [`Flags`](flags) | フラグを組み合わせて指定します。 |
| [`Replace`](replace) | 見つかった文字列を置き換える、置換後の文字列を指定します。[`BatchReplace`](../selection/batch_replace) メソッドと [`BatchReplaceInFiles`](../editor/editor_batchreplaceinfiles) メソッドで使用されます。 |
| [`Value`](value) | 検索する文字列を指定します。 |

## バージョン

EmEditor Professional Version 16.0 以上で利用できます。

```{toctree}
:hidden:
:maxdepth: 1
begin
column
enabled
end
exflags
flags
replace
value
```
