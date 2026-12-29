# DisplayProp オブジェクト

このオブジェクトには、構成のプロパティの [\[表示\] ページ](../../dlg/properties/display/index) の設定が含まれています。取得するには、[`Config` オブジェクト](../config/index)の [`Display`](../config/display) プロパティを使用します。設定を変更した後は、[`Save` メソッド](../config/save)を呼び出してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`CharacterSpace`](character_space) | 構成のプロパティの [\[表示\] ページ](../../dlg/properties/display/index) の \[文字間\] テキスト ボックスに相当します。 |
| [`ColorList`](color_list) | 色のリストの [DisplayList コレクション](../display_list/index) を取得します。 |
| [`LineSpace`](line_space) | 構成のプロパティの [\[表示\] ページ](../../dlg/properties/display/index) の \[行間\] テキスト ボックスに相当します。 |
| [`QuoteMarks`](quote_marks) | 構成のプロパティの [\[表示\] ページ](../../dlg/properties/display/index) の \[引用マーク\] テキスト ボックスに相当します。 |
| [`SearchColors`](search_colors) | 構成のプロパティの [\[表示\] ページ](../../dlg/properties/display/index) の \[検索色\] テキスト ボックスに相当します。 |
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
