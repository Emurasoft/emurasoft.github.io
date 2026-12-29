# WrapProp 개체

이 개체에는 **구성 속성**의 [**줄 바꿈** 페이지](../../dlg/properties/wrap/index) 설정이 들어 있습니다. 이 개체를 가져오려면 [`Config` 개체](../config/index)의 [`Wrap`](../config/wrap) 속성을 사용합니다. 설정을 변경한 후에는 [`Save` 메서드](../config/save)를 호출합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`Kinsoku`](kinsoku) | [`KinsokuBegin`](kinsoku_begin) 및 [`KinsokuEnd`](kinsoku_end) 속성의 문자가 줄의 시작과 끝에 오지 않게 할지 여부를 지정합니다. |
| [`KinsokuBegin`](kinsoku_begin) | 줄 바꿈된 줄의 시작에 올 수 없는 문자를 지정합니다. |
| [`KinsokuEnd`](kinsoku_end) | 줄 바꿈된 줄의 끝에 올 수 없는 문자를 지정합니다. |
| [`WordWrap`](word_wrap) | 단어가 나뉘지 않도록 단어 사이에서 줄을 바꿀지 여부를 지정합니다. |
| [`WordWrapAfterMarks`](word_wrap_after_marks) | 문장 부호 뒤에서도 줄을 바꿀 수 있게 할지 여부를 지정합니다. |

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
