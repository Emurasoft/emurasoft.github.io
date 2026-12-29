# FontProp 개체

이 개체에는 **구성 속성**의 [**글꼴 사용자 지정** 대화 상자](../../dlg/properties/font/index) 설정이 들어 있습니다. 이 개체를 가져오려면 [`Config` 개체](../config/index)의 [`Font`](../config/font) 속성을 사용합니다. 설정을 변경한 후에는 [`Save` 메서드](../config/save)를 호출합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`DisplayList`](display_list) | 화면 표시용 [FontList 컬렉션](../font_list/index)을 검색합니다. |
| [`PrintList`](print_list) | 인쇄용 [FontList 컬렉션](../font_list/index)을 검색합니다. |
| [`SameFontPrint`](same_font_print) | 글꼴 사용자 지정 대화 상자의 [**화면 글꼴을 프린터 글꼴로 사용** 체크 박스](../../dlg/properties/font/index)에 해당합니다. |
| [`UsePrinterFont`](use_printer_font) | 글꼴 사용자 지정 대화 상자의 [**아래 목록에 기본 프린터 글꼴 포함** 체크 박스](../../dlg/properties/font/index)에 해당합니다. |

## 예시

### \[JavaScript\]

다음 예시는 일반 글꼴의 크기를 변경합니다.

```javascript
cfg = document.Config;
cfg.Font.DisplayList.Item( eeFontNormal ).Size = 12;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
display_list
print_list
same_font_print
use_printer_font
```
