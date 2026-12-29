# DoubleClickOnly 속성 (LinkProp 개체)

한 번 클릭으로는 링크와 다른 활성 문자열이 열리지 않게 할지 여부를 지정합니다. 구성 속성의 [**링크** 페이지](../../dlg/properties/link/index)에 있는 **더블 클릭만 사용** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.DoubleClickOnly;
object.DoubleClickOnly = b;
```

### \[VBScript\]

```vbscript
b = object.DoubleClickOnly
object.DoubleClickOnly = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Link.DoubleClickOnly = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
