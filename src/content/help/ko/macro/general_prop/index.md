# GeneralProp 개체

이 개체에는 **구성 속성**의 [**일반** 페이지](../../dlg/properties/general/index) 설정이 들어 있습니다. 이 개체를 가져오려면 [`Config` 개체](../config/index)의 [`General`](../config/general) 속성을 사용합니다. 설정을 변경한 후에는 [`Save` 메서드](../config/save)를 호출합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`AllowControlCharacter`](allow_control_character) | Ctrl 키와 영문자 키가 바로 가기 키가 아닌 경우 이 키로 제어 문자를 입력할 수 있게 할지 여부를 지정합니다. |
| [`LineColumnMode`](line_column_mode) | 줄 번호와 열 번호를 표시할 때 줄과 열을 세는 방법을 지정합니다. |
| [`LineNumbersZeroBase`](line_numbers_zero_base) | 화면의 줄 번호와 열 번호를 0부터 시작할지 여부를 지정합니다. 매크로에서 사용하는 번호는 바뀌지 않습니다. |
| [`MarginNormal`](margin_normal) | 줄을 바꿀 길이를 바이트 단위로 지정합니다. [`WrapMode`](wrap_mode) 속성이 eeWrapByChar일 때만 사용됩니다. |
| [`MarginQuote`](margin_quote) | 인용된 줄을 바꿀 길이를 바이트 단위로 지정합니다. [`WrapMode`](wrap_mode) 속성이 eeWrapByChar일 때만 사용됩니다. |
| [`NoSpaceEdge`](no_space_edge) | 줄 번호를 표시하지 않을 때 텍스트를 창의 왼쪽 가장자리에 바로 붙여 표시할지 여부를 지정합니다. |
| [`OpenIME`](open_ime) | EmEditor를 시작할 때 입력 방법 편집기(IME)를 켤지 여부를 지정합니다. |
| [`PasteAnsi`](paste_ansi) | 텍스트를 유니코드가 아니라 항상 시스템 기본 인코딩으로 붙여 넣을지 여부를 지정합니다. |
| [`PreserveReturnsClipboard`](preserve_returns_clipboard) | 텍스트를 복사하여 붙여 넣을 때 개행 문자를 그대로 유지할지 여부를 지정합니다. |
| [`QuoteCharacter`](quote_character) | 인용된 줄의 시작을 나타내는 문자를 지정합니다. [**따옴표 내 복사** 명령](../../cmd/edit/edit_copy_prefix)에서도 이 문자를 사용합니다. |
| [`ShowLineNumbers`](show_line_numbers) | 왼쪽에 줄 번호를 표시할지 여부를 지정합니다. |
| [`ShowPage`](show_page) | 인쇄할 때의 각 페이지의 끝과 페이지 번호를 표시할지 여부를 지정합니다. |
| [`ShowRuler`](show_ruler) | 위쪽에 눈금자를 표시할지 여부를 지정합니다. |
| [`VirtualSpace`](virtual_space) | 커서를 줄의 끝을 넘어 이동할 수 있게 할지 여부를 지정합니다. |
| [`WrapMode`](wrap_mode) | 긴 줄을 바꿀지 여부와 바꿀 위치를 지정합니다. |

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
