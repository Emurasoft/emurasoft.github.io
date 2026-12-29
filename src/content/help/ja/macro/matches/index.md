# Matches コレクション

Matches コレクションは、正規表現の検索結果を表す [Match オブジェクト](../match/index) のコレクションを提供します。このコレクションの最初のアイテムは一致した全体 (後方参照 0) で、その後にサブマッチ (後方参照 1, 2, 3, ...) が続きます。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`Count`](count) | アイテムの数を取得します。アイテムは、一致した文字列全体と、括弧で囲んだ各部分に一致した文字列です。 |
| [`Item`](item) | 指定するインデックスの Match オブジェクトを取得します。Item(0) はマッチしたアイテム全体 (後方参照 0) を、Item(1) は後方参照 1 を返します。 |

## 例

### \[JavaScript\]

次の例では、日付を年、月、日に分割します。

```javascript
re = editor.regex;
re.Pattern = "(\\d+)-(\\d+)-(\\d+)";
m = re.Find( "2026-01-31" );
alert( "Year: " + m.Item( 1 ).Value + "\r\nMonth: " + m.Item( 2 ).Value + "\r\nDay: " + m.Item( 3 ).Value );
```

## バージョン

EmEditor Professional Version 15.9 以上で利用できます。

```{toctree}
:hidden:
:maxdepth: 1
count
item
```
