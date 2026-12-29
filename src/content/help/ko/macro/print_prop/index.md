# PrintProp 개체

이 개체에는 **구성 속성**의 [**인쇄** 페이지](../../dlg/properties/print/index) 설정이 들어 있습니다. 이 개체를 가져오려면 [`Config` 개체](../config/index)의 [`Print`](../config/print) 속성을 사용합니다. 설정을 변경한 후에는 [`Save` 메서드](../config/save)를 호출합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`DrawSeparatingLines`](draw_separating_lines) | 구성 속성의 [**인쇄** 페이지](../../dlg/properties/print/index)에 있는 **구분선 그리기** 체크 박스에 해당합니다. |
| [`Footer`](footer) | 구성 속성의 [**인쇄** 페이지](../../dlg/properties/print/index)에 있는 **바닥글** 텍스트 상자에 해당합니다. |
| [`Header`](header) | 구성 속성의 [**인쇄** 페이지](../../dlg/properties/print/index)에 있는 **머리글** 텍스트 상자에 해당합니다. |
| [`IgnoreColor`](ignore_color) | 구성 속성의 [**인쇄** 페이지](../../dlg/properties/print/index)에 있는 **색과 밑줄 무시** 체크 박스에 해당합니다. |
| [`LineSpace`](line_space) | 구성 속성의 [**인쇄** 페이지](../../dlg/properties/print/index)에 있는 **줄 사이 공백** 텍스트 상자에 해당합니다. |
| [`ShowLineNumbers`](show_line_numbers) | 구성 속성의 [**인쇄** 페이지](../../dlg/properties/print/index)에 있는 **줄 번호 인쇄** 체크 박스에 해당합니다. |
| [`WrapPage`](wrap_page) | 구성 속성의 [**인쇄** 페이지](../../dlg/properties/print/index)에 있는 **인쇄 시 페이지 기준 줄 바꿈** 체크 박스에 해당합니다. |

## 예시

### \[JavaScript\]

다음 예시는 줄 번호도 인쇄하도록 설정합니다.

```javascript
cfg = document.Config;
cfg.Print.ShowLineNumbers = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
draw_separating_lines
footer
header
ignore_color
line_space
show_line_numbers
wrap_page
```
