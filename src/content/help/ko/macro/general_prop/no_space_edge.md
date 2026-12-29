# NoSpaceEdge 속성 (GeneralProp 개체)

줄 번호를 표시하지 않을 때 텍스트를 창의 왼쪽 가장자리에 바로 붙여 표시할지 여부를 지정합니다. 구성 속성의 [**일반** 페이지](../../dlg/properties/general/index)에 있는 **창 왼쪽 가장자리에 공백 없음** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.NoSpaceEdge;
object.NoSpaceEdge = b;
```

### \[VBScript\]

```vbscript
b = object.NoSpaceEdge
object.NoSpaceEdge = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.General.NoSpaceEdge = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
