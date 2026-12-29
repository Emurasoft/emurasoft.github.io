# KinsokuEnd 속성 (WrapProp 개체)

줄 바꿈된 줄의 끝에 올 수 없는 문자를 지정합니다. 구성 속성의 [**줄 바꿈** 페이지](../../dlg/properties/wrap/index)에 있는 **줄 끝에 허용 안 함** 텍스트 상자에 해당합니다.

### \[JavaScript\]

```javascript
str = object.KinsokuEnd;
object.KinsokuEnd = str;
```

### \[VBScript\]

```vbscript
str = object.KinsokuEnd
object.KinsokuEnd = str
```

## 참고

문자열은 최대 127자까지 지정할 수 있습니다.

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Wrap.KinsokuEnd = "([{";
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
