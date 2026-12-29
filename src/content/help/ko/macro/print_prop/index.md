# PrintProp 개체

이 개체에는 **구성 속성**의 [**인쇄** 페이지](../../dlg/properties/print/index) 설정이 들어 있습니다. 이 개체를 가져오려면 [`Config` 개체](../config/index)의 [`Print`](../config/print) 속성을 사용합니다. 설정을 변경한 후에는 [`Save` 메서드](../config/save)를 호출합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`DrawSeparatingLines`](draw_separating_lines) | 머리글과 본문 사이, 본문과 바닥글 사이에 선을 넣을지 여부를 지정합니다. |
| [`Footer`](footer) | 인쇄할 각 페이지의 아래쪽에 넣을 텍스트를 지정합니다. |
| [`Header`](header) | 인쇄할 각 페이지의 위쪽에 넣을 텍스트를 지정합니다. |
| [`IgnoreColor`](ignore_color) | 텍스트를 색과 밑줄 없이 인쇄할지 여부를 지정합니다. |
| [`LineSpace`](line_space) | 인쇄할 때 줄 사이의 간격을 한 줄 높이의 1/10 단위로 지정합니다. |
| [`ShowLineNumbers`](show_line_numbers) | 줄 번호를 인쇄할지 여부를 지정합니다. |
| [`WrapPage`](wrap_page) | 인쇄할 때 용지 너비에 맞춰 줄을 바꿀지 여부를 지정합니다. |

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
