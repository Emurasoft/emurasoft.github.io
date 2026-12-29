# WrapProp 개체

이 개체에는 **구성 속성**의 [**줄 바꿈** 페이지](../../dlg/properties/wrap/index) 설정이 들어 있습니다. 이 개체를 가져오려면 [`Config` 개체](../config/index)의 [`Wrap`](../config/wrap) 속성을 사용합니다. 설정을 변경한 후에는 [`Save` 메서드](../config/save)를 호출합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`Kinsoku`](kinsoku) | 구성 속성의 [**줄 바꿈** 페이지](../../dlg/properties/wrap/index)에 있는 **다음 문자 줄 바꿈 처리** 체크 박스에 해당합니다. |
| [`KinsokuBegin`](kinsoku_begin) | 구성 속성의 [**줄 바꿈** 페이지](../../dlg/properties/wrap/index)에 있는 **줄 시작에 허용 안 함** 텍스트 상자에 해당합니다. |
| [`KinsokuEnd`](kinsoku_end) | 구성 속성의 [**줄 바꿈** 페이지](../../dlg/properties/wrap/index)에 있는 **줄 끝에 허용 안 함** 텍스트 상자에 해당합니다. |
| [`WordWrap`](word_wrap) | 구성 속성의 [**줄 바꿈** 페이지](../../dlg/properties/wrap/index)에 있는 **단어 단위 줄 바꿈** 체크 박스에 해당합니다. |
| [`WordWrapAfterMarks`](word_wrap_after_marks) | 구성 속성의 [**줄 바꿈** 페이지](../../dlg/properties/wrap/index)에 있는 **기호 뒤 단어 단위 줄 바꿈 사용** 체크 박스에 해당합니다. |

## 예시

### \[JavaScript\]

다음 예시는 줄 끝에서 단어를 나누지 않도록 설정합니다.

```javascript
cfg = document.Config;
cfg.Wrap.WordWrap = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
kinsoku
kinsoku_begin
kinsoku_end
word_wrap
word_wrap_after_marks
```
