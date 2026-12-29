# IndentProp 개체

이 개체에는 **구성 속성**의 [**탭/들여쓰기** 대화 상자](../../dlg/properties/general/indent/index) 설정이 들어 있습니다. 이 개체를 가져오려면 [`Config` 개체](../config/index)의 [`Indent`](../config/indent) 속성을 사용합니다. 설정을 변경한 후에는 [`Save` 메서드](../config/save)를 호출합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`AutoIndent`](auto_indent) | 새 줄을 이전 줄과 같은 들여쓰기로 시작할지 여부를 지정합니다. |
| [`Begin`](begin) | 다음 줄의 들여쓰기를 한 수준 늘리는 문자를 지정합니다. |
| [`End`](end) | 줄의 들여쓰기를 한 수준 줄이는 문자를 지정합니다. |
| [`EndOfStatement`](end_of_statement) | 구문의 끝을 나타내는 문자를 지정합니다. |
| [`IgnoreAfter`](ignore_after) | 정규식을 지정합니다. 이 정규식과 일치하는 줄 다음에서는 들여쓰기가 자동으로 바뀌지 않습니다. |
| [`IndentColumns`](indent_columns) | 들여쓰기 한 수준의 너비를 문자 수로 지정합니다. |
| [`InsertSpaces`](insert_spaces) | Tab 키를 누를 때 탭 대신 공백을 삽입할지 여부를 지정합니다. |
| [`RegExp`](reg_exp) | [`Begin`](begin), [`End`](end) 및 [`EndOfStatement`](end_of_statement) 속성을 정규식으로 취급할지 여부를 지정합니다. |
| [`TabColumns`](tab_columns) | 탭의 너비를 문자 수로 지정합니다. |
| [`WrapIndent`](wrap_indent) | 줄 바꿈된 부분을 그 줄의 들여쓰기 위치에서 시작할지 여부를 지정합니다. |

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
