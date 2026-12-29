# IndentProp 개체

이 개체에는 **구성 속성**의 [**탭/들여쓰기** 대화 상자](../../dlg/properties/general/indent/index) 설정이 들어 있습니다. 이 개체를 가져오려면 [`Config` 개체](../config/index)의 [`Indent`](../config/indent) 속성을 사용합니다. 설정을 변경한 후에는 [`Save` 메서드](../config/save)를 호출합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`AutoIndent`](auto_indent) | [**탭/들여쓰기** 대화 상자](../../dlg/properties/general/indent/index)의 **자동 들여쓰기 활성화** 체크 박스에 해당합니다. |
| [`Begin`](begin) | [**탭/들여쓰기** 대화 상자](../../dlg/properties/general/indent/index)의 **들여쓰기 시작** 텍스트 상자에 해당합니다. |
| [`End`](end) | [**탭/들여쓰기** 대화 상자](../../dlg/properties/general/indent/index)의 **들여쓰기 끝** 텍스트 상자에 해당합니다. |
| [`EndOfStatement`](end_of_statement) | [**탭/들여쓰기** 대화 상자](../../dlg/properties/general/indent/index)의 **구문의 끝** 텍스트 상자에 해당합니다. |
| [`IgnoreAfter`](ignore_after) | [**탭/들여쓰기** 대화 상자](../../dlg/properties/general/indent/index)의 **(정규식) 다음 무시** 텍스트 상자에 해당합니다. |
| [`IndentColumns`](indent_columns) | [**탭/들여쓰기** 대화 상자](../../dlg/properties/general/indent/index)의 **들여쓰기 열** 텍스트 상자에 해당합니다. |
| [`InsertSpaces`](insert_spaces) | [**탭/들여쓰기** 대화 상자](../../dlg/properties/general/indent/index)의 **탭 대신 공백 삽입** 체크 박스에 해당합니다. |
| [`RegExp`](reg_exp) | [**탭/들여쓰기** 대화 상자](../../dlg/properties/general/indent/index)의 **정규식 사용** 체크 박스에 해당합니다. |
| [`TabColumns`](tab_columns) | [**탭/들여쓰기** 대화 상자](../../dlg/properties/general/indent/index)의 **탭 열** 텍스트 상자에 해당합니다. |
| [`WrapIndent`](wrap_indent) | [**탭/들여쓰기** 대화 상자](../../dlg/properties/general/indent/index)의 **줄 바꿈 들여쓰기** 체크 박스에 해당합니다. |

## 예시

### \[JavaScript\]

다음 예시는 탭 대신 공백 네 개를 사용하도록 설정합니다.

```javascript
cfg = document.Config;
cfg.Indent.TabColumns = 4;
cfg.Indent.IndentColumns = 4;
cfg.Indent.InsertSpaces = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
auto_indent
begin
end
end_of_statement
ignore_after
indent_columns
insert_spaces
reg_exp
tab_columns
wrap_indent
```
