# HighlightProp 개체

이 개체에는 **구성 속성**의 [**강조 표시 (1)** 페이지](../../dlg/properties/highlight1/index) 및 [**강조 표시 (2)** 페이지](../../dlg/properties/highlight2/index) 설정이 들어 있습니다. 이 개체를 가져오려면 [`Config` 개체](../config/index)의 [`Highlight`](../config/highlight) 속성을 사용합니다. 설정을 변경한 후에는 [`Save` 메서드](../config/save)를 호출합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`AutoCompleteBrackets`](auto_complete_brackets) | 여는 괄호나 따옴표를 입력할 때 닫는 괄호나 따옴표를 삽입할지 여부를 지정합니다. |
| [`CommentBegin`](comment_begin) | 한 줄 이상의 주석을 시작하는 문자열을 지정합니다. |
| [`CommentEnd`](comment_end) | 한 줄 이상의 주석을 끝내는 문자열을 지정합니다. |
| [`Enabled`](enabled) | [`List`](list) 속성의 단어를 강조 표시할지 여부를 지정합니다. |
| [`EscapeCharacter`](escape_character) | 문자열 안의 따옴표를 일반 문자로 취급하게 하는 문자를 지정합니다. |
| [`HighlightCharRef`](highlight_char_ref) | \&copy;와 같은 HTML 문자 참조를 활성 문자열로 사용할지 여부를 지정합니다. |
| [`HighlightMatchingBrackets`](highlight_matching_brackets) | 커서가 괄호 위치에 있을 때 짝이 되는 괄호를 강조 표시할지 여부를 지정합니다. |
| [`HighlightMatchingTag`](highlight_matching_tag) | XML 또는 XHTML 문서에서 커서가 태그 안에 있을 때 짝이 되는 태그를 강조 표시할지 여부를 지정합니다. |
| [`LineComment1`](line_comment1) | 줄의 끝까지 이어지는 주석을 시작하는 첫 번째 문자열을 지정합니다. |
| [`LineComment2`](line_comment2) | 줄의 끝까지 이어지는 주석을 시작하는 두 번째 문자열을 지정합니다. |
| [`List`](list) | [`HighlightList` 컬렉션](../highlight_list/index)을 검색합니다. |
| [`QuoteContinue`](quote_continue) | 따옴표로 묶인 문자열이 다음 줄로 이어질 수 있게 할지 여부를 지정합니다. |
| [`QuoteDouble`](quote_double) | 큰따옴표로 묶인 문자열을 강조 표시할지 여부를 지정합니다. |
| [`QuoteSingle`](quote_single) | 작은따옴표로 묶인 문자열을 강조 표시할지 여부를 지정합니다. |
| [`ScriptBegin`](script_begin) | 문서에서 스크립트를 시작하는 문자열을 지정합니다. |
| [`ScriptEnd`](script_end) | 문서에서 스크립트를 끝내는 문자열을 지정합니다. |
| [`SpecialSyntax`](special_syntax) | HTML, Markdown과 같은 특수 구문을 지정합니다. |
| [`TagBegin`](tag_begin) | 태그를 시작하는 문자를 지정합니다. |
| [`TagEnd`](tag_end) | 태그를 끝내는 문자를 지정합니다. |

## 예시

### \[JavaScript\]

다음 예시는 강조 표시할 단어를 추가합니다.

```javascript
cfg = document.Config;
cfg.Highlight.Enabled = true;
cfg.Highlight.List.Add( "TODO", 0, true, false, false, true, false, false );
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
auto_complete_brackets
comment_begin
comment_end
enabled
escape_character
highlight_char_ref
highlight_matching_brackets
highlight_matching_tag
line_comment1
line_comment2
list
quote_continue
quote_double
quote_single
script_begin
script_end
special_syntax
tag_begin
tag_end
```
