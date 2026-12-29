# PrintProp オブジェクト

このオブジェクトには、構成のプロパティの [\[印刷\] ページ](../../dlg/properties/print/index) の設定が含まれています。取得するには、[`Config` オブジェクト](../config/index)の [`Print`](../config/print) プロパティを使用します。設定を変更した後は、[`Save` メソッド](../config/save)を呼び出してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`DrawSeparatingLines`](draw_separating_lines) | ヘッダーおよびフッターと本文の間に、区切り線を引くかどうかを指定します。 |
| [`Footer`](footer) | 印刷する各ページの下部に入れる文字列を指定します。 |
| [`Header`](header) | 印刷する各ページの上部に入れる文字列を指定します。 |
| [`IgnoreColor`](ignore_color) | 色と下線を付けずに印刷するかどうかを指定します。 |
| [`LineSpace`](line_space) | 印刷する行と行の間隔を、1 行の高さの 10 分の 1 を単位として指定します。 |
| [`ShowLineNumbers`](show_line_numbers) | 行番号を印刷するかどうかを指定します。 |
| [`WrapPage`](wrap_page) | 印刷する時に、行を用紙の幅で折り返すかどうかを指定します。 |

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
