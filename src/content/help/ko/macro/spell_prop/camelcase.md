# CamelCase 속성 (SpellProp 개체)

"colorList"와 같은 이름의 각 부분을 하나의 단어로 검사할지 여부를 지정합니다. 구성 속성의 [**맞춤법** 페이지](../../dlg/properties/spell/index)에 있는 **CamelCase 지원** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.CamelCase;
object.CamelCase = b;
```

### \[VBScript\]

```vbscript
b = object.CamelCase
object.CamelCase = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Spell.CamelCase = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 10.00 이상에서 지원됩니다.
