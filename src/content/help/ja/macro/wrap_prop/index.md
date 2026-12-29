# WrapProp オブジェクト

このオブジェクトには、構成のプロパティの [\[禁則文字\] ページ](../../dlg/properties/wrap/index) の設定が含まれています。取得するには、[`Config` オブジェクト](../config/index)の [`Wrap`](../config/wrap) プロパティを使用します。設定を変更した後は、[`Save` メソッド](../config/save)を呼び出してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`Kinsoku`](kinsoku) | 構成のプロパティの [\[禁則文字\] ページ](../../dlg/properties/wrap/index) の \[禁則処理を行う\] チェック ボックスに相当します。 |
| [`KinsokuBegin`](kinsoku_begin) | 構成のプロパティの [\[禁則文字\] ページ](../../dlg/properties/wrap/index) の \[行頭禁則文字\] テキスト ボックスに相当します。 |
| [`KinsokuEnd`](kinsoku_end) | 構成のプロパティの [\[禁則文字\] ページ](../../dlg/properties/wrap/index) の \[行末禁則文字\] テキスト ボックスに相当します。 |
| [`WordWrap`](word_wrap) | 構成のプロパティの [\[禁則文字\] ページ](../../dlg/properties/wrap/index) の \[欧文ワード ラップを行う\] チェック ボックスに相当します。 |
| [`WordWrapAfterMarks`](word_wrap_after_marks) | 構成のプロパティの [\[禁則文字\] ページ](../../dlg/properties/wrap/index) の \[記号の後の折り返しを有効にする\] チェック ボックスに相当します。 |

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
