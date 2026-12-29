# WordWrapAfterMarks 속성 (WrapProp 개체)

문장 부호 뒤에서도 줄을 바꿀 수 있게 할지 여부를 지정합니다. 구성 속성의 [**줄 바꿈** 페이지](../../dlg/properties/wrap/index)에 있는 **기호 뒤 단어 단위 줄 바꿈 사용** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.WordWrapAfterMarks;
object.WordWrapAfterMarks = b;
```

### \[VBScript\]

```vbscript
b = object.WordWrapAfterMarks
object.WordWrapAfterMarks = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Wrap.WordWrapAfterMarks = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
