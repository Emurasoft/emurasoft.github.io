# CharacterSpace 속성 (DisplayProp 개체)

문자 사이의 간격을 픽셀 단위로 지정합니다. 구성 속성의 [**디스플레이** 페이지](../../dlg/properties/display/index)에 있는 **문자 간격** 텍스트 상자에 해당합니다.

### \[JavaScript\]

```javascript
n = object.CharacterSpace;
object.CharacterSpace = n;
```

### \[VBScript\]

```vbscript
n = object.CharacterSpace
object.CharacterSpace = n
```

## 참고

값은 0부터 30까지 지정할 수 있습니다. 이 범위를 벗어난 값을 지정하면 오류가 발생합니다.

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Display.CharacterSpace = 1;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
