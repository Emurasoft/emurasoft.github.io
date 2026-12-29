# HighlightItem オブジェクト

このオブジェクトは、強調表示する単語の 1 つを表します。取得するには、[`HighlightList` コレクション](../highlight_list/index)を使用します。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`Case`](case) | 大文字と小文字が一致する場合にだけ、単語を強調表示するかどうかを指定します。 |
| [`Color`](color) | 強調表示の色を指定します。 |
| [`InsideTag`](inside_tag) | タグの内側にある場合にだけ、単語を強調表示するかどうかを指定します。 |
| [`Name`](name) | 強調表示する単語を指定します。 |
| [`RegExp`](reg_exp) | 単語が正規表現かどうかを指定します。 |
| [`RightAll`](right_all) | 単語からウィンドウの右端までを強調表示するかどうかを指定します。 |
| [`RightSide`](right_side) | 単語から行末までを強調表示するかどうかを指定します。 |
| [`Word`](word) | 独立した単語の場合にだけ、強調表示するかどうかを指定します。 |

## 例

### \[JavaScript\]

次の例では、現在の構成で強調表示する単語を表示します。

```javascript
list = document.Config.Highlight.List;
str = "";
for( i = 1; i <= list.Count; i++ ) {
	str += list.Item( i ).Name + " ";
}
alert( str );
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。

```{toctree}
:hidden:
:maxdepth: 1
case
color
inside_tag
name
reg_exp
right_all
right_side
word
```
