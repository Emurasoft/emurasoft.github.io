# VirtualSpace 속성 (GeneralProp 개체)

커서를 줄의 끝을 넘어 이동할 수 있게 할지 여부를 지정합니다. 구성 속성의 [**일반** 페이지](../../dlg/properties/general/index)에 있는 **가상 공간 활성화** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.VirtualSpace;
object.VirtualSpace = b;
```

### \[VBScript\]

```vbscript
b = object.VirtualSpace
object.VirtualSpace = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.General.VirtualSpace = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
