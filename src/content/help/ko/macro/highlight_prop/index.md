# HighlightProp 개체

이 개체에는 **구성 속성**의 [**강조 표시 (1)** 페이지](../../dlg/properties/highlight1/index) 및 [**강조 표시 (2)** 페이지](../../dlg/properties/highlight2/index) 설정이 들어 있습니다. 이 개체를 가져오려면 [`Config` 개체](../config/index)의 [`Highlight`](../config/highlight) 속성을 사용합니다. 설정을 변경한 후에는 [`Save` 메서드](../config/save)를 호출합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`AutoCompleteBrackets`](auto_complete_brackets) | 구성 속성의 [**강조 표시 (2)** 페이지](../../dlg/properties/highlight2/index)에 있는 **괄호/따옴표 자동 완성** 체크 박스에 해당합니다. |
| [`CommentBegin`](comment_begin) | 구성 속성의 [**강조 표시 (2)** 페이지](../../dlg/properties/highlight2/index)에 있는 **주석** 그룹 상자 - **시작** 텍스트 상자에 해당합니다. |
| [`CommentEnd`](comment_end) | 구성 속성의 [**강조 표시 (2)** 페이지](../../dlg/properties/highlight2/index)에 있는 **주석** 그룹 상자 - **종료** 텍스트 상자에 해당합니다. |
| [`Enabled`](enabled) | 구성 속성의 [**강조 표시 (1)** 페이지](../../dlg/properties/highlight1/index)에 있는 **키워드 강조 사용** 체크 박스에 해당합니다. |
| [`EscapeCharacter`](escape_character) | 구성 속성의 [**강조 표시 (2)** 페이지](../../dlg/properties/highlight2/index)에 있는 **따옴표로 묶인 문자열** 그룹 상자 - **이스케이프 문자** 텍스트 상자에 해당합니다. |
| [`HighlightCharRef`](highlight_char_ref) | 구성 속성의 [**링크** 페이지](../../dlg/properties/link/index)에 있는 **활성 문자열** 목록 상자의 **HTML 문자 참조** 항목에 해당합니다. |
| [`HighlightMatchingBrackets`](highlight_matching_brackets) | 구성 속성의 [**강조 표시 (2)** 페이지](../../dlg/properties/highlight2/index)에 있는 **일치하는 괄호 강조** 체크 박스에 해당합니다. |
| [`HighlightMatchingTag`](highlight_matching_tag) | 구성 속성의 [**강조 표시 (2)** 페이지](../../dlg/properties/highlight2/index)에 있는 **일치하는 태그 강조** 체크 박스에 해당합니다. |
| [`LineComment1`](line_comment1) | 구성 속성의 [**강조 표시 (2)** 페이지](../../dlg/properties/highlight2/index)에 있는 **주석** 그룹 상자 - **줄 주석** (1) 텍스트 상자에 해당합니다. |
| [`LineComment2`](line_comment2) | 구성 속성의 [**강조 표시 (2)** 페이지](../../dlg/properties/highlight2/index)에 있는 **주석** 그룹 상자 - **줄 주석** (2) 텍스트 상자에 해당합니다. |
| [`List`](list) | [`HighlightList` 컬렉션](../highlight_list/index)을 검색합니다. |
| [`QuoteContinue`](quote_continue) | 구성 속성의 [**강조 표시 (2)** 페이지](../../dlg/properties/highlight2/index)에 있는 **따옴표로 묶인 문자열** 그룹 상자 - **다음 줄로 계속** 체크 박스에 해당합니다. |
| [`QuoteDouble`](quote_double) | 구성 속성의 [**강조 표시 (2)** 페이지](../../dlg/properties/highlight2/index)에 있는 **따옴표로 묶인 문자열** 그룹 상자 - **큰 따옴표** \["..."\] 체크 박스에 해당합니다. |
| [`QuoteSingle`](quote_single) | 구성 속성의 [**강조 표시 (2)** 페이지](../../dlg/properties/highlight2/index)에 있는 **따옴표로 묶인 문자열** 그룹 상자 - **작은 따옴표** \['...'\] 체크 박스에 해당합니다. |
| [`ScriptBegin`](script_begin) | 구성 속성의 [**강조 표시 (2)** 페이지](../../dlg/properties/highlight2/index)에 있는 **스크립트** 그룹 상자 - **시작** 텍스트 상자에 해당합니다. |
| [`ScriptEnd`](script_end) | 구성 속성의 [**강조 표시 (2)** 페이지](../../dlg/properties/highlight2/index)에 있는 **스크립트** 그룹 상자 - **종료** 텍스트 상자에 해당합니다. |
| [`SpecialSyntax`](special_syntax) | 구성 속성의 [**강조 표시 (2)** 페이지](../../dlg/properties/highlight2/index)에 있는 **특수 구문** 드롭다운 목록 상자에 해당합니다. |
| [`TagBegin`](tag_begin) | 구성 속성의 [**강조 표시 (1)** 페이지](../../dlg/properties/highlight1/index)에 있는 **태그 시작** 텍스트 상자에 해당합니다. |
| [`TagEnd`](tag_end) | 구성 속성의 [**강조 표시 (1)** 페이지](../../dlg/properties/highlight1/index)에 있는 **태그 종료** 텍스트 상자에 해당합니다. |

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
