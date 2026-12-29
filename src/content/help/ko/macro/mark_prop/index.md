# MarkProp 개체

이 개체에는 **구성 속성**의 [**편집 기호** 페이지](../../dlg/properties/marks/index) 설정이 들어 있습니다. 이 개체를 가져오려면 [`Config` 개체](../config/index)의 [`Mark`](../config/mark) 속성을 사용합니다. 설정을 변경한 후에는 [`Save` 메서드](../config/save)를 호출합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`CrLfDifferent`](cr_lf_different) | CR과 LF를 서로 다른 기호로 표시할지 여부를 지정합니다. |
| [`ShowControlCharacters`](show_control_characters) | 제어 문자를 표시할지 여부를 지정합니다. |
| [`ShowDBSpaces`](show_db_spaces) | 전각 공백을 기호로 표시할지 여부를 지정합니다. |
| [`ShowEOF`](show_eof) | 문서의 끝을 기호로 표시할지 여부를 지정합니다. |
| [`ShowIndentGuides`](show_indent_guides) | 들여쓰기를 세로선으로 표시할지 여부를 지정합니다. |
| [`ShowReturns`](show_returns) | 개행 문자를 기호로 표시할지 여부를 지정합니다. |
| [`ShowSpaces`](show_spaces) | 공백을 기호로 표시할지 여부를 지정합니다. |
| [`ShowTabs`](show_tabs) | 탭을 기호로 표시할지 여부를 지정합니다. |
| [`ShowUserDefinedGuides`](show_user_defined_guides) | 사용자가 정의한 세로선을 표시할지 여부를 지정합니다. |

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
