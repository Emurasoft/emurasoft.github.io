# URLCharactersNotEnd 속성 (LinkProp 개체)

웹 주소와 전자 메일 주소의 끝에 올 수 없는 문자를 지정합니다. 구성 속성의 [**링크** 페이지](../../dlg/properties/link/index)에 있는 **끝에 허용되지 않는 문자** 텍스트 상자에 해당합니다.

### \[JavaScript\]

```javascript
s = object.URLCharactersNotEnd;
object.URLCharactersNotEnd = s;
```

### \[VBScript\]

```vbscript
s = object.URLCharactersNotEnd
object.URLCharactersNotEnd = s
```

## 참고

ASCII 문자(U+0001~U+007F)만 사용되며, 그 밖의 문자는 무시됩니다. 이 속성에 지정한 문자는 [URLCharacters](url_characters) 속성에도 추가됩니다.

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Link.URLCharactersNotEnd = ".,;:!?";
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
