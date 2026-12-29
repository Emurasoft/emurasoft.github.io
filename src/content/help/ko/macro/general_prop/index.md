# GeneralProp 개체

이 개체에는 **구성 속성**의 [**일반** 페이지](../../dlg/properties/general/index) 설정이 들어 있습니다. 이 개체를 가져오려면 [`Config` 개체](../config/index)의 [`General`](../config/general) 속성을 사용합니다. 설정을 변경한 후에는 [`Save` 메서드](../config/save)를 호출합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`AllowControlCharacter`](allow_control_character) | 구성 속성의 [**일반** 페이지](../../dlg/properties/general/index)에 있는 **컨트롤 문자 삽입 허용** 체크 박스에 해당합니다. |
| [`LineColumnMode`](line_column_mode) | 구성 속성의 [**일반** 페이지](../../dlg/properties/general/index)에 있는 **줄/열 번호 표시 방식** 드롭다운 목록 상자에 해당합니다. |
| [`LineNumbersZeroBase`](line_numbers_zero_base) | 구성 속성의 [**일반** 페이지](../../dlg/properties/general/index)에 있는 **0부터 시작하는 줄/열 번호 표시** 체크 박스에 해당합니다. |
| [`MarginNormal`](margin_normal) | 구성 속성의 [**일반** 페이지](../../dlg/properties/general/index)에 있는 **일반 줄 여백** 텍스트 상자에 해당합니다. |
| [`MarginQuote`](margin_quote) | 구성 속성의 [**일반** 페이지](../../dlg/properties/general/index)에 있는 **따옴표 붙은 줄 여백** 텍스트 상자에 해당합니다. |
| [`NoSpaceEdge`](no_space_edge) | 구성 속성의 [**일반** 페이지](../../dlg/properties/general/index)에 있는 **창 왼쪽 가장자리에 공백 없음** 체크 박스에 해당합니다. |
| [`OpenIME`](open_ime) | 구성 속성의 [**일반** 페이지](../../dlg/properties/general/index)에 있는 **입력 방법 편집기 실행** 체크 박스에 해당합니다. |
| [`PasteAnsi`](paste_ansi) | 구성 속성의 [**일반** 페이지](../../dlg/properties/general/index)에 있는 **항상 시스템 기본 인코딩으로 붙여넣기** 체크 박스에 해당합니다. |
| [`PreserveReturnsClipboard`](preserve_returns_clipboard) | 구성 속성의 [**일반** 페이지](../../dlg/properties/general/index)에 있는 **클립보드의 개행 문자 유지** 체크 박스에 해당합니다. |
| [`QuoteCharacter`](quote_character) | 구성 속성의 [**일반** 페이지](../../dlg/properties/general/index)에 있는 **따옴표 문자** 텍스트 상자에 해당합니다. |
| [`ShowLineNumbers`](show_line_numbers) | 구성 속성의 [**일반** 페이지](../../dlg/properties/general/index)에 있는 **줄 번호 보이기** 체크 박스에 해당합니다. |
| [`ShowPage`](show_page) | 구성 속성의 [**일반** 페이지](../../dlg/properties/general/index)에 있는 **페이지 번호 보이기** 체크 박스에 해당합니다. |
| [`ShowRuler`](show_ruler) | 구성 속성의 [**일반** 페이지](../../dlg/properties/general/index)에 있는 **눈금자 보이기** 체크 박스에 해당합니다. |
| [`VirtualSpace`](virtual_space) | 구성 속성의 [**일반** 페이지](../../dlg/properties/general/index)에 있는 **가상 공간 활성화** 체크 박스에 해당합니다. |
| [`WrapMode`](wrap_mode) | 구성 속성의 [**일반** 페이지](../../dlg/properties/general/index)에 있는 **줄 바꿈** 드롭다운 목록 상자에 해당합니다. |

## 예시

### \[JavaScript\]

다음 예시는 눈금자와 줄 번호를 표시합니다.

```javascript
cfg = document.Config;
cfg.General.ShowRuler = true;
cfg.General.ShowLineNumbers = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
allow_control_character
line_column_mode
line_numbers_zero_base
margin_normal
margin_quote
no_space_edge
open_ime
paste_ansi
preserve_returns_clipboard
quote_character
show_line_numbers
show_page
show_ruler
virtual_space
wrap_mode
```
