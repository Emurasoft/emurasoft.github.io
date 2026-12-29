# DoubleLineScroll 속성 (ScrollProp 개체)

창을 한 번에 두 줄씩 스크롤할지 여부를 지정합니다. 구성 속성의 [**스크롤** 페이지](../../dlg/properties/scroll/index)에 있는 **2줄 스크롤** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.DoubleLineScroll;
object.DoubleLineScroll = b;
```

### \[VBScript\]

```vbscript
b = object.DoubleLineScroll
object.DoubleLineScroll = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Scroll.DoubleLineScroll = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
