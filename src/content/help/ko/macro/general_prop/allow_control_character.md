# AllowControlCharacter 속성 (GeneralProp 개체)

Ctrl 키와 영문자 키가 바로 가기 키가 아닌 경우 이 키로 제어 문자를 입력할 수 있게 할지 여부를 지정합니다. 구성 속성의 [**일반** 페이지](../../dlg/properties/general/index)에 있는 **컨트롤 문자 삽입 허용** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.AllowControlCharacter;
object.AllowControlCharacter = b;
```

### \[VBScript\]

```vbscript
b = object.AllowControlCharacter
object.AllowControlCharacter = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.General.AllowControlCharacter = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
