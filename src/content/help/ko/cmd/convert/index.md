# 변환 범주

|     |     |
| --- | --- |
| **[새 줄 삽입](../convert/insert_cr_wrap)** | 현재 선택 영역 내 줄 바꾸기 지점에 새 줄을 삽입합니다. |
| **[새 줄 제거](../convert/delete_cr_wrap)** | 각 단락에서 선택한 줄 사이의 개행 문자를 제거하여 줄을 합칩니다. |
| **[줄 나누기](../convert/split_lines)** | 새 줄을 삽입하여 줄을 나눈 후 후행 공백을 제거합니다. |
| **[줄 합치기](../convert/join_lines)** | 각 단락에서 선택한 줄을 한 줄로 합치고, 합친 줄 사이에 공백을 넣습니다. |
| **[대문자](../convert/make_upper)** | 선택 영역을 모두 대문자로 변환합니다. |
| **[소문자](../convert/make_lower)** | 선택 영역을 모두 소문자로 변환합니다. |
| **[단어 첫 글자 대문자](../convert/capitalize)** | 선택영역 내의 각 단어 첫글자를 대문자로 합니다. |
| **[반각](../convert/zen_to_han)** | 전각 문자를 반각 문자로 변환합니다. |
| **[전각](../convert/han_to_zen)** | 반각 문자를 전각 문자로 변환합니다. |
| **[탭으로 바꾸기](../convert/tabify)** | 탭으로 동일 공백을 변환합니다. |
| **[탭 해제](../convert/untabify)** | 탭을 동일 공백으로 변환합니다. |
| **[줄 들여쓰기](../convert/indent)** | 선택 영역의 줄 들여쓰기를 합니다. |
| **[줄 내어쓰기](../convert/unindent)** | 선택 영역의 줄 내어쓰기를 합니다. |
| **[주석](../convert/edit_comment)** | 선택 영역 또는 현재 줄을 주석으로 처리합니다. |
| **[주석 표시 제거](../convert/edit_uncomment)** | 선택 영역 또는 현재 줄에 주석 표시를 제거합니다. |
| **[선행 공백 제거](../convert/sel_trim_left)** | 선택에서 선행 공백, 탭 그리고 전각 공백을 제거합니다. |
| **[후행 공백 제거](../convert/sel_trim_right)** | 선택에서 후행 공백, 탭 그리고 전각 공백을 제거합니다. |
| **[빈 줄 제거](../convert/remove_empty_lines)** | 선택 영역 또는 전체 문서에서 빈 줄을 제거합니다. |
| **[빈 열 제거](../convert/remove_empty_columns)** | CSV 문서에서 빈 열을 제거합니다. |
| **[다시 변환](../convert/reconvert)** | 재변환을 지원하는 IME를 사용하여 선택 영역을 다시 변환합니다. |
| **[문서 서식](format_document)** | 언어 서버 프로토콜을 사용하여 전체 문서의 서식을 지정합니다. |
| **[선택 영역 서식 명령 {{win}}](format_selection)** | 언어 서버 프로토콜을 사용하여 선택 영역의 서식을 지정합니다. |
| **[HTML/XML 문자 참조를 유니코드로](../convert/decode_html_char_ref)** | HTML/XML 문자 참조에서 선택된 텍스트를 디코딩합니다. |
| **[유니코드를 HTML/XML 숫자 참조로](../convert/encode_html_char_ref)** | 선택한 텍스트를 HTML/XML 숫자 문자 참조로 인코딩합니다. |
| **[유니코드를 HTML 문자 항목 참조로](../convert/encode_html_char_entity_ref)** | 선택한 텍스트를 HTML 문자 엔터티 참조로 인코딩합니다. |
| **[유니버설 문자 이름을 유니코드로](../convert/decode_ucn)** | 유니버설 문자 이름으로부터 선택된 텍스트를 디코딩합니다. |
| **[유니코드를 유니버설 문자 이름으로](../convert/encode_ucn)** | 선택된 텍스트를 유니버설 문자 이름으로 인코딩합니다. |
| **[퍼센트 인코딩에서 유니코드로 (현재 인코딩)](../convert/decode_percent)** | 선택된 텍스트를 현재 인코딩을 사용하여 퍼센트 인코딩에서 유니코드로 디코딩합니다. |
| **[유니코드에서 퍼센트 인코딩으로 (현재 인코딩)](../convert/encode_percent)** | 선택된 텍스트를 현재 인코딩을 사용하여 퍼센트 인코딩으로 인코딩합니다. |
| **[퍼센트 인코딩에서 유니코드로 (UTF-8)](../convert/decode_percent_utf8)** | 선택된 텍스트를 UTF-8 인코딩을 사용하여 퍼센트 인코딩에서 유니코드로 디코딩합니다. |
| **[유니코드에서 퍼센트 인코딩으로 (UTF-8)](../convert/encode_percent_utf8)** | 선택된 텍스트를 UTF-8 인코딩을 사용하여 퍼센트 인코딩으로 인코딩합니다. |
| **[Base64를 일반 텍스트로 (현재 인코딩)](../convert/decode_base64)** | 현재 인코딩을 사용하여 선택된 Base64 인코딩 텍스트를 일반 텍스트로 디코딩합니다. |
| **[일반 텍스트를 Base64로 (현재 인코딩)](../convert/encode_base64)** | 현재 인코딩을 사용하여 선택된 일반 텍스트를 Base64로 인코딩합니다. |
| **[Base64를 일반 텍스트로 (UTF-8)](../convert/decode_base64_utf8)** | UTF-8을 사용하여 선택된 Base64 인코딩 텍스트를 일반 텍스트로 디코딩합니다. |
| **[일반 텍스트를 Base64로 (UTF-8)](../convert/encode_base64_utf8)** | UTF-8을 사용하여 선택된 일반 텍스트를 Base64로 인코딩합니다. |
| **[Base64를 이진 파일로](../convert/decode_base64_binary)** | 선택된 Base64 인코딩 텍스트를 이진 파일로 디코딩합니다. |
| **[이진 파일을 Base64로](../convert/encode_base64_binary)** | 이진 파일을 Base64로 인코딩합니다. |
| **[유니코드 정규형 폼 C(정규형 구성)](../convert/unicode_norm_fc)** | 선택한 문자열에 유니코드 정규화 형식 C(정규 합성)를 적용합니다. |
| **[유니코드 정규형 폼 D(정규형 분해)](../convert/unicode_norm_fd)** | 선택한 문자열에 유니코드 정규화 형식 D(정규 분해)를 적용합니다. |
| **[유니코드 정규형 폼 KC(호환성 구성)](../convert/unicode_norm_fkc)** | 선택한 문자열에 유니코드 정규화 형식 KC(호환 합성)를 적용합니다. |
| **[유니코드 정규형 폼 KD(호환성 분해)](../convert/unicode_norm_fkd)** | 선택한 문자열에 유니코드 정규화 형식 KD(호환 분해)를 적용합니다. |
| **[Markdown에서 HTML로](../convert/markdown_to_html)** | 선택한 텍스트를 Markdown에서 HTML로 변환합니다. |
| **[HTML에서 Markdown으로](../convert/html_to_markdown)** | 선택한 텍스트를 HTML에서 Markdown으로 변환합니다. |
| **[Markdown에서 일반 텍스트로](../convert/markdown_to_text)** | 선택한 텍스트를 Markdown에서 일반 텍스트로 변환합니다. |
| **[HTML에서 일반 텍스트로](../convert/html_to_text)** | 선택한 텍스트를 HTML에서 일반 텍스트로 변환합니다. |

```{toctree}
:maxdepth: 1
:hidden:
insert_cr_wrap
delete_cr_wrap
split_lines
join_lines
make_upper
make_lower
capitalize
zen_to_han
han_to_zen
tabify
untabify
indent
unindent
edit_comment
edit_uncomment
sel_trim_left
sel_trim_right
remove_empty_lines
remove_empty_columns
reconvert
format_document
format_selection
decode_html_char_ref
encode_html_char_ref
encode_html_char_entity_ref
decode_ucn
encode_ucn
decode_percent
encode_percent
decode_percent_utf8
encode_percent_utf8
decode_base64
encode_base64
decode_base64_utf8
encode_base64_utf8
decode_base64_binary
encode_base64_binary
unicode_norm_fc
unicode_norm_fd
unicode_norm_fkc
unicode_norm_fkd
markdown_to_html
html_to_markdown
markdown_to_text
html_to_text
```
