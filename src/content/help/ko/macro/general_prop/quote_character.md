# QuoteCharacter 속성 (GeneralProp 개체)

인용된 줄의 시작을 나타내는 문자를 지정합니다. [**따옴표 내 복사** 명령](../../cmd/edit/edit_copy_prefix)에서도 이 문자를 사용합니다. 구성 속성의 [**일반** 페이지](../../dlg/properties/general/index)에 있는 **따옴표 문자** 텍스트 상자에 해당합니다.

### \[JavaScript\]

```javascript
str = object.QuoteCharacter;
object.QuoteCharacter = str;
```

### \[VBScript\]

```vbscript
str = object.QuoteCharacter
object.QuoteCharacter = str
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.General.QuoteCharacter = ">";
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
