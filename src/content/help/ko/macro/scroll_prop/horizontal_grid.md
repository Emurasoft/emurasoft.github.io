# HorizontalGrid 속성 (ScrollProp 개체)

각 줄 아래에 가로선을 표시할지 여부를 지정합니다. 구성 속성의 [**스크롤** 페이지](../../dlg/properties/scroll/index)에 있는 **가로 눈금** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.HorizontalGrid;
object.HorizontalGrid = b;
```

### \[VBScript\]

```vbscript
b = object.HorizontalGrid
object.HorizontalGrid = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Scroll.HorizontalGrid = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 10.00 이상에서 지원됩니다.
