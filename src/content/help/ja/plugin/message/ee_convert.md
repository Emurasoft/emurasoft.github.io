# EE\_CONVERT

文字変換を行います。このメッセージを直接送ることができます。[Editor\_Convert インライン関数](../macro/editor_convert) は、このメッセージの代わりに [EE\_CONVERT\_EX](ee_convert_ex) メッセージを送ります。

```cpp
EE_CONVERT
wParam = (WPARAM) (UINT) nFlags;
lParam = (LPARAM) (LPCWSTR) szChars;
```

## パラメーター

`nFlags`

FLAG\_MAKE\_LOWER から FLAG\_HTML\_TO\_TEXT までの値のいずれかを指定します。これらの値を互いに組み合わせることはできません。FLAG\_CONVERT\_SELECT\_ALL およびそれより後の値と組み合わせることができます。

| 定数 | 説明 |
| --- | --- |
| FLAG\_MAKE\_LOWER | 小文字に変換します |
| FLAG\_MAKE\_UPPER | 大文字に変換します |
| FLAG\_HAN\_TO\_ZEN | 全角に変換します |
| FLAG\_ZEN\_TO\_HAN | 半角に変換します |
| FLAG\_CAPITALIZE | 単語の最初の文字を大文字に変換します |
| FLAG\_MAKE\_LOWER\_L | 小文字に変換します (ロケール依存)Version 21.4 以上で利用できます。 |
| FLAG\_MAKE\_UPPER\_L | 大文字に変換します (ロケール依存)Version 21.4 以上で利用できます。 |
| FLAG\_CAPITALIZE\_L | 単語の最初の文字を大文字に変換します (ロケール依存)Version 21.4 以上で利用できます。 |
| FLAG\_NORM\_FORM\_C | 正規化形式 C に正規化します。Version 19.8 以上で利用できます。 |
| FLAG\_NORM\_FORM\_D | 正規化形式 D に正規化します。Version 19.8 以上で利用できます。 |
| FLAG\_NORM\_FORM\_KC | 正規化形式 KC に正規化します。Version 19.8 以上で利用できます。 |
| FLAG\_NORM\_FORM\_KD | 正規化形式 KD に正規化します。Version 19.8 以上で利用できます。 |
| FLAG\_TRIM\_RIGHT | 行末の空白を削除します。Version 21.4 以上で利用できます。 |
| FLAG\_TRIM\_LEFT | 行頭の空白を削除します。Version 21.4 以上で利用できます。 |
| FLAG\_INDENT | 行をインデントします。Version 24.0 以上で利用できます。 |
| FLAG\_UNINDENT | 行のインデントを解除します。Version 24.0 以上で利用できます。 |
| FLAG\_ENCODE\_HTML\_CHAR\_REF | HTML 文字参照にエンコードします。Version 21.3 以上で利用できます。 |
| FLAG\_ENCODE\_HTML\_CHAR\_ENTITY\_REF | HTML 文字実体参照にエンコードします。Version 21.3 以上で利用できます。 |
| FLAG\_DECODE\_HTML\_CHAR\_REF | HTML 文字参照をデコードします。Version 21.3 以上で利用できます。 |
| FLAG\_ENCODE\_UCN | Universal Character Namesにエンコードします。Version 21.3 以上で利用できます。 |
| FLAG\_DECODE\_UCN | Universal Character Namesをデコードします。Version 21.3 以上で利用できます。 |
| FLAG\_ENCODE\_PERCENT | パーセント エンコーディングでエンコードします。Version 21.3 以上で利用できます。 |
| FLAG\_ENCODE\_PERCENT\_UTF8 | パーセント エンコーディング (UTF-8) でエンコードします。Version 21.3 以上で利用できます。 |
| FLAG\_DECODE\_PERCENT | パーセント エンコーディングをデコードします。Version 21.3 以上で利用できます。 |
| FLAG\_DECODE\_PERCENT\_UTF8 | パーセント エンコーディング (UTF-8) をデコードします。Version 21.3 以上で利用できます。 |
| FLAG\_ENCODE\_BASE64 | Base64 でエンコードします。Version 21.4 以上で利用できます。 |
| FLAG\_ENCODE\_BASE64\_UTF8 | Base64 (UTF-8) でエンコードします。Version 21.4 以上で利用できます。 |
| FLAG\_DECODE\_BASE64 | Base64 をデコードします。Version 21.4 以上で利用できます。 |
| FLAG\_DECODE\_BASE64\_UTF8 | Base64 (UTF-8) をデコードします。Version 21.4 以上で利用できます。 |
| FLAG\_DECODE\_MIME\_BASE64 | MIME Base64 をデコードします。Version 22.5.1 以上で利用できます。 |
| FLAG\_MARKDOWN\_TO\_HTML | Markdown を HTML に変換します。Version 25.0 以上で利用できます。 |
| FLAG\_HTML\_TO\_MARKDOWN | HTML を Markdown に変換します。Version 25.0 以上で利用できます。 |
| FLAG\_MARKDOWN\_TO\_TEXT | Markdown をプレーン テキストに変換します。Version 25.0 以上で利用できます。 |
| FLAG\_HTML\_TO\_TEXT | HTML をプレーン テキストに変換します。Version 25.0 以上で利用できます。 |
| FLAG\_CONVERT\_SELECT\_ALL | テキスト全部を対象とします。これが指定されていない場合、選択テキストのみを対象とします。 |
| FLAG\_CONVERT\_KATA | かたかなを対象とします |
| FLAG\_CONVERT\_ALPHANUMERIC | 英数字を対象とします |
| FLAG\_CONVERT\_MARK | 記号を対象とします |
| FLAG\_CONVERT\_SPACE | 空白を対象とします |
| FLAG\_CONVERT\_KANA\_MARK | かな記号を対象とします |
| FLAG\_CONVERT\_CUSTOM | FLAG\_HAN\_TO\_ZEN または FLAG\_ZEN\_TO\_HAN が指定されている場合、szChars パラメーターは、変換する個々の文字を指定します。この値を指定する場合は、szChars パラメーターも指定する必要があり、FLAG\_CONVERT\_KATA、FLAG\_CONVERT\_ALPHANUMERIC、FLAG\_CONVERT\_MARK、FLAG\_CONVERT\_SPACE、FLAG\_CONVERT\_KANA\_MARK の値は無視されます。Version 19.1 以上で利用できます。 |
| FLAG\_JAPANESE\_YEN | U+005C (REVERSE SOLIDUS) を U+FFE5 (FULLWIDTH YEN SIGN) に変換します。逆も同じです。 |
| FLAG\_KOREAN\_WON | U+005C (REVERSE SOLIDUS) を U+FFE6 (FULLWIDTH WON SIGN) に変換します。逆も同じです。 |
| FLAG\_RIGHT\_SINGLE\_QUOTATION | U+0027 (APOSTROPHE) を U+2019 (RIGHT SINGLE QUOTATION MARK) に変換します。逆も同じです。Version 19.1 以上で利用できます。 |
| FLAG\_RIGHT\_DOUBLE\_QUOTATION | U+0022 (QUOTATION MARK) を U+201D (RIGHT DOUBLE QUOTATION MARK) に変換します。逆も同じです。Version 19.1 以上で利用できます。 |

FLAG\_HAN\_TO\_ZEN または FLAG\_ZEN\_TO\_HAN を指定する場合は、FLAG\_CONVERT\_KATA、FLAG\_CONVERT\_ALPHANUMERIC、FLAG\_CONVERT\_MARK、FLAG\_CONVERT\_SPACE、FLAG\_CONVERT\_KANA\_MARK、FLAG\_CONVERT\_CUSTOM のうち 1 つ以上も指定する必要があります。指定しない場合、変換は失敗します。

`szChars`

FLAG\_CONVERT\_CUSTOM が指定されている場合、変換する個々の全角文字の組み合わせを設定できます。使用しない場合は、このパラメーターを NULL に設定します。

## 戻り値

成功すると 0 以外を返します。失敗すると 0 を返します。何も変更されなかった場合も、メッセージは成功します。文書が書き換え禁止の場合、または何も選択されておらず FLAG\_CONVERT\_SELECT\_ALL も指定されていない場合、メッセージは失敗します。FLAG\_INDENT と FLAG\_UNINDENT は、何も選択されていない場合、現在の行を変換します。高速ビュー モードでは、このメッセージは常に失敗します。代わりに [EE\_CONVERT\_EX](ee_convert_ex) メッセージを使用してください。
