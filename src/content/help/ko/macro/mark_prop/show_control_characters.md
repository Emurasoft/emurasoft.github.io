# ShowControlCharacters 속성 (MarkProp 개체)

제어 문자를 표시할지 여부를 지정합니다. 구성 속성의 [**편집 기호** 페이지](../../dlg/properties/marks/index)에 있는 **컨트롤 문자 보이기** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.ShowControlCharacters;
object.ShowControlCharacters = b;
```

### \[VBScript\]

```vbscript
b = object.ShowControlCharacters
object.ShowControlCharacters = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Mark.ShowControlCharacters = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
