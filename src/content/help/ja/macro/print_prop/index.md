# PrintProp オブジェクト

このオブジェクトには、構成のプロパティの [\[印刷\] ページ](../../dlg/properties/print/index) の設定が含まれています。取得するには、[`Config` オブジェクト](../config/index)の [`Print`](../config/print) プロパティを使用します。設定を変更した後は、[`Save` メソッド](../config/save)を呼び出してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`DrawSeparatingLines`](draw_separating_lines) | 構成のプロパティの [\[印刷\] ページ](../../dlg/properties/print/index) の \[区切り線を引く\] チェック ボックスに相当します。 |
| [`Footer`](footer) | 構成のプロパティの [\[印刷\] ページ](../../dlg/properties/print/index) の \[フッター\] テキスト ボックスに相当します。 |
| [`Header`](header) | 構成のプロパティの [\[印刷\] ページ](../../dlg/properties/print/index) の \[ヘッダー\] テキスト ボックスに相当します。 |
| [`IgnoreColor`](ignore_color) | 構成のプロパティの [\[印刷\] ページ](../../dlg/properties/print/index) の \[色と下線を無効にする\] チェック ボックスに相当します。 |
| [`LineSpace`](line_space) | 構成のプロパティの [\[印刷\] ページ](../../dlg/properties/print/index) の \[行間隔\] テキスト ボックスに相当します。 |
| [`ShowLineNumbers`](show_line_numbers) | 構成のプロパティの [\[印刷\] ページ](../../dlg/properties/print/index) の \[行番号を印刷\] チェック ボックスに相当します。 |
| [`WrapPage`](wrap_page) | 構成のプロパティの [\[印刷\] ページ](../../dlg/properties/print/index) の \[印刷時ページの右端で折り返す\] チェック ボックスに相当します。 |

## 例

### \[JavaScript\]

次の例では、行番号を印刷するように設定します。

```javascript
cfg = document.Config;
cfg.Print.ShowLineNumbers = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。

```{toctree}
:hidden:
:maxdepth: 1
draw_separating_lines
footer
header
ignore_color
line_space
show_line_numbers
wrap_page
```
