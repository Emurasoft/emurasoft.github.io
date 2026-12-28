# 텍스트를 인코딩하거나 디코딩하려면

EmEditor는 텍스트를 Base64나 URL의 퍼센트 인코딩 등의 형식으로 변환하거나 이러한 형식에서 되돌릴 수 있습니다.

1. 텍스트를 선택합니다.
2. **변환** 메뉴에서 **인코드/디코드**를 선택한 다음 명령을 선택합니다.

| 형식 | 예 | 인코딩 | 디코딩 |
| --- | --- | --- | --- |
| Base64 | `Q2Fmw6k=` | [**일반 텍스트를 Base64로 (UTF-8)**](../../cmd/convert/encode_base64_utf8) | [**Base64를 일반 텍스트로 (UTF-8)**](../../cmd/convert/decode_base64_utf8) |
| 퍼센트 인코딩 | `Caf%C3%A9` | [**유니코드를 퍼센트 인코딩으로 (UTF-8)**](../../cmd/convert/encode_percent_utf8) | [**퍼센트 인코딩을 유니코드로 (UTF-8)**](../../cmd/convert/decode_percent_utf8) |
| HTML/XML 문자 참조 | `Caf&#233;` | [**유니코드를 HTML/XML 숫자 참조로**](../../cmd/convert/encode_html_char_ref) | [**HTML/XML 문자 참조를 유니코드로**](../../cmd/convert/decode_html_char_ref) |
| 유니버설 문자 이름 | `Caf\u00E9` | [**유니코드를 유니버설 문자 이름으로**](../../cmd/convert/encode_ucn) | [**유니버설 문자 이름을 유니코드로**](../../cmd/convert/decode_ucn) |

텍스트를 선택하지 않으면 EmEditor가 문서 전체를 변환할지 묻습니다.

## Markdown, HTML, 일반 텍스트 간에 변환하려면

같은 메뉴에서 [**Markdown에서 HTML로**](../../cmd/convert/markdown_to_html), [**HTML에서 Markdown으로**](../../cmd/convert/html_to_markdown), [**Markdown에서 일반 텍스트로**](../../cmd/convert/markdown_to_text) 또는 [**HTML에서 일반 텍스트로**](../../cmd/convert/html_to_text)를 선택합니다. {{pro}}

## 같아 보이는 두 문자열이 일치하지 않으면

유니코드에서는 같은 문자를 두 가지 방법으로 나타낼 수 있습니다. 예를 들어 "é"는 한 문자일 수도 있고 "e"와 악센트 기호로 이루어질 수도 있습니다. 모든 곳에서 같은 방법을 사용하려면 텍스트를 선택하고 같은 메뉴에서 [**유니코드 정규화 형식 C(정규 합성)**](../../cmd/convert/unicode_norm_fc)을 선택합니다.

## 참조

- [파일의 인코딩을 변경하려면](../file/file_encoding)
- [문자의 코드를 확인하려면](../view/view_watch)
- [HTML을 편집하려면](edit_html)
