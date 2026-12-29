# ShowLineNumbers 속성 (GeneralProp 개체)

왼쪽에 줄 번호를 표시할지 여부를 지정합니다. 구성 속성의 [**일반** 페이지](../../dlg/properties/general/index)에 있는 **줄 번호 보이기** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.ShowLineNumbers;
object.ShowLineNumbers = b;
```

### \[VBScript\]

```vbscript
b = object.ShowLineNumbers
object.ShowLineNumbers = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.General.ShowLineNumbers = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
