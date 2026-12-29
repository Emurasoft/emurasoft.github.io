# URLCharacters 속성 (LinkProp 개체)

웹 주소와 전자 메일 주소에 사용할 수 있는 문자를 지정합니다. 구성 속성의 [**링크** 페이지](../../dlg/properties/link/index)에 있는 **이 문자들을 인식** 텍스트 상자에 해당합니다.

### \[JavaScript\]

```javascript
s = object.URLCharacters;
object.URLCharacters = s;
```

### \[VBScript\]

```vbscript
s = object.URLCharacters
object.URLCharacters = s
```

## 참고

ASCII 문자(U+0001~U+007F)만 사용되며, 그 밖의 문자는 무시됩니다. 검색한 문자열에는 [URLCharactersNotEnd](url_characters_not_end) 속성의 문자도 포함됩니다. 이 속성을 설정하면 이 속성에 더 이상 포함되지 않는 문자가 URLCharactersNotEnd에서 제거되므로, 이 속성을 URLCharactersNotEnd보다 먼저 설정하십시오.

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Link.URLCharacters = cfg.Link.URLCharacters + "|";
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
