# Enabled 속성 (NoWrapProp 개체)

[`List`](list) 속성의 단어를 줄 끝에서 나누지 않을지 여부를 지정합니다. 구성 속성의 [**줄 바꿈 없음** 페이지](../../dlg/properties/no_wrap/index)에 있는 **줄 바꿈 없는 단어 활성화** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.Enabled;
object.Enabled = b;
```

### \[VBScript\]

```vbscript
b = object.Enabled
object.Enabled = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.NoWrap.Enabled = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
