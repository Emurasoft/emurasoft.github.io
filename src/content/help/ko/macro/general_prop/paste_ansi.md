# PasteAnsi 속성 (GeneralProp 개체)

텍스트를 유니코드가 아니라 항상 시스템 기본 인코딩으로 붙여 넣을지 여부를 지정합니다. 구성 속성의 [**일반** 페이지](../../dlg/properties/general/index)에 있는 **항상 시스템 기본 인코딩으로 붙여넣기** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.PasteAnsi;
object.PasteAnsi = b;
```

### \[VBScript\]

```vbscript
b = object.PasteAnsi
object.PasteAnsi = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.General.PasteAnsi = false;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
