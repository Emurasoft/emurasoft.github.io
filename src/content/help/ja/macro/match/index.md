# Match オブジェクト

このオブジェクトは、正規表現に一致した文字列を表します。取得するには、[`Matches` コレクション](../matches/index)を使用します。このコレクションは、`Regex` オブジェクトの [`Find` メソッド](../regex/find)が返します。[一致する文字列を抽出、変更する (チュートリアル)](../tutorial/tutorial_matches)も参照してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`FirstIndex`](first_index) | 元の文字列内でマッチした位置を 0 から始まる整数で返します。 |
| [`Length`](length) | マッチした文字列の長さを返します。 |
| [`Value`](value) | マッチした値である文字列を返します。 |

## 例

### \[JavaScript\]

次の例では、文書の最初の数値と、文書内でのその位置を表示します。

```javascript
re = editor.regex;
re.Pattern = "\\d+";
m = re.Find( document.Text );
if( m ) {
	alert( m.Item( 0 ).Value + ", " + m.Item( 0 ).FirstIndex );
}
```

## バージョン

EmEditor Professional Version 15.9 以上で利用できます。

```{toctree}
:hidden:
:maxdepth: 1
first_index
length
value
```
