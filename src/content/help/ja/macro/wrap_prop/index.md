# WrapProp オブジェクト

このオブジェクトには、構成のプロパティの [\[禁則文字\] ページ](../../dlg/properties/wrap/index) の設定が含まれています。取得するには、[`Config` オブジェクト](../config/index)の [`Wrap`](../config/wrap) プロパティを使用します。設定を変更した後は、[`Save` メソッド](../config/save)を呼び出してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`Kinsoku`](kinsoku) | [`KinsokuBegin`](kinsoku_begin) プロパティの文字が行頭に、[`KinsokuEnd`](kinsoku_end) プロパティの文字が行末に来ないように折り返すかどうかを指定します。 |
| [`KinsokuBegin`](kinsoku_begin) | 折り返した行の行頭に置くことができない文字を指定します。 |
| [`KinsokuEnd`](kinsoku_end) | 折り返す行の行末に置くことができない文字を指定します。 |
| [`WordWrap`](word_wrap) | 単語の途中で分割されないように、単語の間で行を折り返すかどうかを指定します。 |
| [`WordWrapAfterMarks`](word_wrap_after_marks) | 記号の後でも行を折り返すことができるようにするかどうかを指定します。 |

## 例

### \[JavaScript\]

次の例では、単語を行末で分割しないように設定します。

```javascript
cfg = document.Config;
cfg.Wrap.WordWrap = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。

```{toctree}
:hidden:
:maxdepth: 1
kinsoku
kinsoku_begin
kinsoku_end
word_wrap
word_wrap_after_marks
```
