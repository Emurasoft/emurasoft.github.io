# HalfPage 속성 (ScrollProp 개체)

PageUp 및 PageDown 키로 반 페이지씩 스크롤할지 여부를 지정합니다. 구성 속성의 [**스크롤** 페이지](../../dlg/properties/scroll/index)에 있는 **1/2 페이지 스크롤** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.HalfPage;
object.HalfPage = b;
```

### \[VBScript\]

```vbscript
b = object.HalfPage
object.HalfPage = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Scroll.HalfPage = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
