# 對文字進行編碼或解碼

EmEditor 可以將文字轉換為 Base64 和 URL 的百分號編碼等格式，也可以從這些格式轉換回來。

1. 選取文字。
2. 在 **轉換** 功能表中選擇 **編碼/解碼**，然後選擇命令。

| 格式 | 範例 | 編碼 | 解碼 |
| --- | --- | --- | --- |
| Base64 | `Q2Fmw6k=` | [**將純文字轉換為 Base64 (UTF-8)**](../../cmd/convert/encode_base64_utf8) | [**將 Base64 轉換為純文字(UTF-8)**](../../cmd/convert/decode_base64_utf8) |
| 百分號編碼 | `Caf%C3%A9` | [**將 Unicode 轉為百分號編碼(UTF-8)**](../../cmd/convert/encode_percent_utf8) | [**將百分號編碼轉為 Unicode (UTF-8)**](../../cmd/convert/decode_percent_utf8) |
| HTML/XML 字元參照 | `Caf&#233;` | [**將 Unicode 轉換為 HTML/XML 數值字元參照**](../../cmd/convert/encode_html_char_ref) | [**將 HTML/XML 字元參照轉換為 Unicode**](../../cmd/convert/decode_html_char_ref) |
| 通用字元名稱 | `Caf\u00E9` | [**將 Unicode 轉換為通用字元名稱**](../../cmd/convert/encode_ucn) | [**將通用字元名稱轉換為 Unicode**](../../cmd/convert/decode_ucn) |

如果沒有選取文字，EmEditor 會詢問是否要轉換整個文件。

## 在 Markdown、HTML 和純文字之間轉換

在同一個功能表中，選擇 [**Markdown 轉 HTML**](../../cmd/convert/markdown_to_html)、[**HTML 轉 Markdown**](../../cmd/convert/html_to_markdown)、[**Markdown 轉純文字**](../../cmd/convert/markdown_to_text) 或 [**HTML 轉純文字**](../../cmd/convert/html_to_text)。{{pro}}

## 如果兩個字串看起來相同卻不相符

在 Unicode 中，同一個字元可以有兩種表示方式。例如，「é」可以是一個字元，也可以是「e」加上重音符號。若要全部統一為相同的方式，請選取文字，然後在同一個功能表中選擇 [**Unicode 正規化形式 C (標準組合)**](../../cmd/convert/unicode_norm_fc)。

## 另請參閱

- [變更檔案的編碼](../file/file_encoding)
- [檢視字元的字元碼](../view/view_watch)
- [編輯 HTML](edit_html)
