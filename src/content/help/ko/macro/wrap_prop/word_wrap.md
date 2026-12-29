# WordWrap 속성 (WrapProp 개체)

단어가 나뉘지 않도록 단어 사이에서 줄을 바꿀지 여부를 지정합니다. 구성 속성의 [**줄 바꿈** 페이지](../../dlg/properties/wrap/index)에 있는 **단어 단위 줄 바꿈** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.WordWrap;
object.WordWrap = b;
```

### \[VBScript\]

```vbscript
b = object.WordWrap
object.WordWrap = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Wrap.WordWrap = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
