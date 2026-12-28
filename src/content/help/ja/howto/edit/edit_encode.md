# 文字列をエンコードまたはデコードするには

文字列を、Base64 や URL のパーセント エンコーディングなどの形式に変換したり、元に戻したりできます。

1. 文字列を選択します。
2. \[変換\] メニューの \[選択範囲のエンコード/デコード\] から、コマンドを選択します。

| 形式 | 例 | エンコードするコマンド | デコードするコマンド |
| --- | --- | --- | --- |
| Base64 | `Q2Fmw6k=` | [\[プレーン テキストをBase64に変換 (UTF-8)\]](../../cmd/convert/encode_base64_utf8) | [\[Base64をプレーン テキストに変換 (UTF-8)\]](../../cmd/convert/decode_base64_utf8) |
| パーセント エンコーディング | `Caf%C3%A9` | [\[Unicodeをパーセント エンコーディングに変換(UTF-8)\]](../../cmd/convert/encode_percent_utf8) | [\[パーセント エンコーディングをUnicodeに変換(UTF-8)\]](../../cmd/convert/decode_percent_utf8) |
| HTML/XML 文字参照 | `Caf&#233;` | [\[UnicodeをHTML/XML数値文字参照に変換\]](../../cmd/convert/encode_html_char_ref) | [\[HTML/XML文字参照をUnicodeに変換\]](../../cmd/convert/decode_html_char_ref) |
| Universal Character Names | `Caf\u00E9` | [\[UnicodeをUniversal Character Namesに変換\]](../../cmd/convert/encode_ucn) | [\[Universal Character NamesをUnicodeに変換\]](../../cmd/convert/decode_ucn) |

文字列を選択していない場合は、文書全体を変換するかどうかを確認するメッセージが表示されます。

## Markdown、HTML、プレーン テキストを相互に変換するには

同じメニューの [\[MarkdownをHTMLに変換\]](../../cmd/convert/markdown_to_html)、[\[HTMLをMarkdownに変換\]](../../cmd/convert/html_to_markdown)、[\[Markdownをプレーン テキストに変換\]](../../cmd/convert/markdown_to_text)、または [\[HTMLをプレーン テキストに変換\]](../../cmd/convert/html_to_text) を選択します。 {{pro}}

## 同じに見える 2 つの文字列が一致しない場合は

Unicode では、同じ文字を 2 通りの方法で表せることがあります。たとえば、「é」は 1 つの文字で表すことも、「e」とアクセント記号の組み合わせで表すこともできます。すべてを同じ表し方に統一するには、文字列を選択し、同じメニューの [\[Unicode正規化形式C (正準合成)\]](../../cmd/convert/unicode_norm_fc) を選択します。

## 関連項目

- [ファイルのエンコードを変更するには](../file/file_encoding)
- [文字コードを表示するには](../view/view_watch)
- [HTML を編集するには](edit_html)
