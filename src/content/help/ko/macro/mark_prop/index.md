# MarkProp 개체

이 개체에는 **구성 속성**의 [**편집 기호** 페이지](../../dlg/properties/marks/index) 설정이 들어 있습니다. 이 개체를 가져오려면 [`Config` 개체](../config/index)의 [`Mark`](../config/mark) 속성을 사용합니다. 설정을 변경한 후에는 [`Save` 메서드](../config/save)를 호출합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`CrLfDifferent`](cr_lf_different) | 구성 속성의 [**편집 기호** 페이지](../../dlg/properties/marks/index)에 있는 **CR과 LF를 다른 편집 기호로 보이기** 체크 박스에 해당합니다. |
| [`ShowControlCharacters`](show_control_characters) | 구성 속성의 [**편집 기호** 페이지](../../dlg/properties/marks/index)에 있는 **컨트롤 문자 보이기** 체크 박스에 해당합니다. |
| [`ShowDBSpaces`](show_db_spaces) | 구성 속성의 [**편집 기호** 페이지](../../dlg/properties/marks/index)에 있는 **넓은 공백 보이기** 체크 박스에 해당합니다. |
| [`ShowEOF`](show_eof) | 구성 속성의 [**편집 기호** 페이지](../../dlg/properties/marks/index)에 있는 **파일의 끝 보이기** 체크 박스에 해당합니다. |
| [`ShowIndentGuides`](show_indent_guides) | 구성 속성의 [**편집 기호** 페이지](../../dlg/properties/marks/index)에 있는 **들여쓰기 가이드 보이기** 체크 박스에 해당합니다. |
| [`ShowReturns`](show_returns) | 구성 속성의 [**편집 기호** 페이지](../../dlg/properties/marks/index)에 있는 **개행 문자 표시** 체크 박스에 해당합니다. |
| [`ShowSpaces`](show_spaces) | 구성 속성의 [**편집 기호** 페이지](../../dlg/properties/marks/index)에 있는 **공백 보이기** 체크 박스에 해당합니다. |
| [`ShowTabs`](show_tabs) | 구성 속성의 [**편집 기호** 페이지](../../dlg/properties/marks/index)에 있는 **탭 보이기** 체크 박스에 해당합니다. |
| [`ShowUserDefinedGuides`](show_user_defined_guides) | 구성 속성의 [**편집 기호** 페이지](../../dlg/properties/marks/index)에 있는 **사용자 지정 가이드 보이기** 체크 박스에 해당합니다. |

## 예시

### \[JavaScript\]

다음 예시는 공백과 탭을 표시합니다.

```javascript
cfg = document.Config;
cfg.Mark.ShowSpaces = true;
cfg.Mark.ShowTabs = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
cr_lf_different
show_control_characters
show_db_spaces
show_eof
show_indent_guides
show_returns
show_spaces
show_tabs
show_user_defined_guides
```
