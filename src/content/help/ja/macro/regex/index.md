# Regex オブジェクト

このオブジェクトは、EmEditor の正規表現を使用して文字列を検索します。取得するには、[`editor.regex`](../editor/regex) を使用します。[一致する文字列を抽出、変更する (チュートリアル)](../tutorial/tutorial_matches)も参照してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`Engine`](engine) | 正規表現エンジンの種類を設定または取得します。 |
| [`ExFlags`](ex_flags) | 拡張検索フラグを設定または取得します。 |
| [`Flags`](flags) | 検索フラグを設定または取得します。 |
| [`Fuzzy`](fuzzy) | あいまい一致のフラグを設定または取得します。 |
| [`Global`](global) | `Find` が前回一致した位置から検索を続けるかどうか、および `Replace` が一致するすべての文字列を置換するかどうかを、設定または取得します。既定値は false です。 |
| [`IgnoreCase`](ignore_case) | 正規表現が大文字と小文字を区別しないかどうかを設定または取得します。 |
| [`match`](match) | 最後の一致の Matches コレクションを取得します。 |
| [`OnlyWord`](only_word) | 正規表現が単語全体に一致するかどうかを設定または取得します。 |
| [`Pattern`](pattern) | 正規表現を設定または取得します。 |
| [`SeparateCrLf`](separate_cr_lf) | 正規表現が CR と LF を区別するかどうかを設定または取得します。 |

## メソッド

| メソッド | 説明 |
| --- | --- |
| [`Find`](find) | 指定する文字列から正規表現を検索し、見つかったら Matches コレクションを返します。 |
| [`Replace`](replace) | 指定する文字列から正規表現を検索し、指定する文字列で置換します。 |
| [`Test`](test) | 文字列全体が正規表現に一致するかどうかをテストします。 |

## 例

### \[JavaScript\]

次の例では、文書内のすべての数値を表示します。

```javascript
re = editor.regex;
re.Pattern = "\\d+";
re.Global = true;
strText = document.Text;
str = "";
while( m = re.Find( strText ) ) {
	str += m.Item( 0 ).Value + "\r\n";
}
alert( str );
```

## バージョン

EmEditor Professional Version 15.9 以上で利用できます。

```{toctree}
:hidden:
:maxdepth: 1
engine
ex_flags
find
flags
fuzzy
global
ignore_case
match
only_word
pattern
replace
separate_cr_lf
test
```
