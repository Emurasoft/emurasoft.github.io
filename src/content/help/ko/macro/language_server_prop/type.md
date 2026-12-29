# Type 속성 (LanguageServerProp 개체)

EmEditor가 사용할 언어 서버를 지정합니다. 구성 속성의 [**언어 서버** 페이지](../../dlg/properties/language_server/index)에 있는 **문서 유형** 드롭다운 목록 상자에 해당합니다.

### \[JavaScript\]

```javascript
type = object.Type;
object.Type = type;
```

### \[VBScript\]

```vbscript
type = object.Type
object.Type = type
```

## 참고

Type 속성은 다음 값 중 하나여야 합니다.

|  |  |
| --- | --- |
| eeTypeCSS | CSS |
| eeTypeCpp | C++ |
| eeTypeHTML | HTML |
| eeTypeJS | JavaScript |
| eeTypeJSON | JSON |
| eeTypePerl | Perl |
| eeTypePython | Python |

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.LanguageServer.Type = eeTypeJS;
cfg.Save();
```

## 버전

EmEditor Professional 버전 23.0 이상에서 지원됩니다.
