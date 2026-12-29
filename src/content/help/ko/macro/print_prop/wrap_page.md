# WrapPage 속성 (PrintProp 개체)

인쇄할 때 용지 너비에 맞춰 줄을 바꿀지 여부를 지정합니다. 구성 속성의 [**인쇄** 페이지](../../dlg/properties/print/index)에 있는 **인쇄 시 페이지 기준 줄 바꿈** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.WrapPage;
object.WrapPage = b;
```

### \[VBScript\]

```vbscript
b = object.WrapPage
object.WrapPage = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Print.WrapPage = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
