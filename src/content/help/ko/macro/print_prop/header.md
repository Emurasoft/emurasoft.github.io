# Header 속성 (PrintProp 개체)

인쇄할 각 페이지의 위쪽에 넣을 텍스트를 지정합니다. 구성 속성의 [**인쇄** 페이지](../../dlg/properties/print/index)에 있는 **머리글** 텍스트 상자에 해당합니다.

### \[JavaScript\]

```javascript
s = object.Header;
object.Header = s;
```

### \[VBScript\]

```vbscript
s = object.Header
object.Header = s
```

## 참고

문자열은 최대 115자까지 지정할 수 있습니다.

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Print.Header = "&n&r&d";
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
