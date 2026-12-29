# KanaURL 속성 (LinkProp 개체)

웹 주소와 전자 메일 주소에 반각 가타카나와 같이 ASCII가 아닌 반각 문자를 허용할지 여부를 지정합니다. 구성 속성의 [**링크** 페이지](../../dlg/properties/link/index)에 있는 **URI와 이메일 주소에 반각 유니코드 문자 포함 가능** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.KanaURL;
object.KanaURL = b;
```

### \[VBScript\]

```vbscript
b = object.KanaURL
object.KanaURL = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Link.KanaURL = false;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
