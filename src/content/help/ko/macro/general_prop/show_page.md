# ShowPage 속성 (GeneralProp 개체)

인쇄할 때의 각 페이지의 끝과 페이지 번호를 표시할지 여부를 지정합니다. 구성 속성의 [**일반** 페이지](../../dlg/properties/general/index)에 있는 **페이지 번호 보이기** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.ShowPage;
object.ShowPage = b;
```

### \[VBScript\]

```vbscript
b = object.ShowPage
object.ShowPage = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.General.ShowPage = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
