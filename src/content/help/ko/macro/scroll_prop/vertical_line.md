# VerticalLine 속성 (ScrollProp 개체)

커서가 있는 열에 세로선을 표시할지 여부를 지정합니다. 구성 속성의 [**스크롤** 페이지](../../dlg/properties/scroll/index)에 있는 **세로 줄** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.VerticalLine;
object.VerticalLine = b;
```

### \[VBScript\]

```vbscript
b = object.VerticalLine
object.VerticalLine = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Scroll.VerticalLine = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
