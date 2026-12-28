# To Encode or Decode Text

EmEditor can convert text to and from formats such as Base64 and the percent-encoding of URLs.

1. Select the text.
2. On the **Convert** menu, select **Encode/Decode**, and then select the command.

| Format | Example | To encode | To decode |
| --- | --- | --- | --- |
| Base64 | `Q2Fmw6k=` | [**Plain Text to Base64 (UTF-8)**](../../cmd/convert/encode_base64_utf8) | [**Base64 to Plain Text (UTF-8)**](../../cmd/convert/decode_base64_utf8) |
| Percent-encoding | `Caf%C3%A9` | [**Unicode to Percent-encoding (UTF-8)**](../../cmd/convert/encode_percent_utf8) | [**Percent-encoding to Unicode (UTF-8)**](../../cmd/convert/decode_percent_utf8) |
| HTML/XML character reference | `Caf&#233;` | [**Unicode to HTML/XML Numeric Character Reference**](../../cmd/convert/encode_html_char_ref) | [**HTML/XML Character Reference to Unicode**](../../cmd/convert/decode_html_char_ref) |
| Universal character name | `Caf\u00E9` | [**Unicode to Universal Character Names**](../../cmd/convert/encode_ucn) | [**Universal Character Names to Unicode**](../../cmd/convert/decode_ucn) |

If you do not select text, EmEditor asks whether to convert the whole document.

## To Convert Between Markdown, HTML, and Plain Text

Select [**Markdown to HTML**](../../cmd/convert/markdown_to_html), [**HTML to Markdown**](../../cmd/convert/html_to_markdown), [**Markdown to Plain Text**](../../cmd/convert/markdown_to_text), or [**HTML to Plain Text**](../../cmd/convert/html_to_text) in the same menu. {{pro}}

## If Two Strings Look the Same but Do Not Match

Unicode can write the same character in two ways. For example, "é" can be one character, or "e" and an accent. Select the text, and in the same menu, select [**Unicode Normalization Form C (Canonical Composition)**](../../cmd/convert/unicode_norm_fc) to use the same way everywhere.

## See Also

- [To Change the Encoding of a File](../file/file_encoding)
- [To See the Code of a Character](../view/view_watch)
- [To Edit HTML](edit_html)
