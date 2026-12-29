# DisplayProp オブジェクト

このオブジェクトには、構成のプロパティの [\[表示\] ページ](../../dlg/properties/display/index) の設定が含まれています。取得するには、[`Config` オブジェクト](../config/index)の [`Display`](../config/display) プロパティを使用します。設定を変更した後は、[`Save` メソッド](../config/save)を呼び出してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`CharacterSpace`](character_space) | 文字と文字の間隔を、ピクセル単位で指定します。 |
| [`ColorList`](color_list) | 色のリストの [DisplayList コレクション](../display_list/index) を取得します。 |
| [`LineSpace`](line_space) | 行と行の間隔を、1 行の高さの 10 分の 1 を単位として指定します。 |
| [`QuoteMarks`](quote_marks) | メールの > のように、引用行の先頭にある文字を指定します。 |
| [`SearchColors`](search_colors) | 最近検索した文字列のうち、いくつを異なる色で強調表示するかを指定します。 |
| [`SearchList`](search_list) | 検索色のリストの [DisplayList コレクション](../display_list/index) を取得します。 |

## 例

### \[JavaScript\]

次の例では、行間を変更します。

```javascript
cfg = document.Config;
cfg.Display.LineSpace = 4;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。

```{toctree}
:hidden:
:maxdepth: 1
character_space
color_list
line_space
quote_marks
search_colors
search_list
```
