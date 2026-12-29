# Kinsoku 속성 (WrapProp 개체)

[`KinsokuBegin`](kinsoku_begin) 및 [`KinsokuEnd`](kinsoku_end) 속성의 문자가 줄의 시작과 끝에 오지 않게 할지 여부를 지정합니다. 구성 속성의 [**줄 바꿈** 페이지](../../dlg/properties/wrap/index)에 있는 **다음 문자 줄 바꿈 처리** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.Kinsoku;
object.Kinsoku = b;
```

### \[VBScript\]

```vbscript
b = object.Kinsoku
object.Kinsoku = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Wrap.Kinsoku = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
