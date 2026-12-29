# OpenIME 속성 (GeneralProp 개체)

EmEditor를 시작할 때 입력 방법 편집기(IME)를 켤지 여부를 지정합니다. 구성 속성의 [**일반** 페이지](../../dlg/properties/general/index)에 있는 **입력 방법 편집기 실행** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.OpenIME;
object.OpenIME = b;
```

### \[VBScript\]

```vbscript
b = object.OpenIME
object.OpenIME = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.General.OpenIME = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
