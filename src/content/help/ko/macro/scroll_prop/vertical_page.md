# VerticalPage 속성 (ScrollProp 개체)

항상 마지막 줄 다음으로 한 페이지 더 아래로 스크롤할 수 있게 할지 여부를 지정합니다. 구성 속성의 [**스크롤** 페이지](../../dlg/properties/scroll/index)에 있는 **항상 1 페이지 세로 스크롤 활성화** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.VerticalPage;
object.VerticalPage = b;
```

### \[VBScript\]

```vbscript
b = object.VerticalPage
object.VerticalPage = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Scroll.VerticalPage = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
