# WrapMode 속성 (GeneralProp 개체)

긴 줄을 바꿀지 여부와 바꿀 위치를 지정합니다. 구성 속성의 [**일반** 페이지](../../dlg/properties/general/index)에 있는 **줄 바꿈** 드롭다운 목록 상자에 해당합니다.

### \[JavaScript\]

```javascript
nMode = object.WrapMode;
object.WrapMode = nMode;
```

### \[VBScript\]

```vbscript
nMode = object.WrapMode
object.WrapMode = nMode
```

## 매개 변수

`nMode`

다음 값 중에서 선택합니다.

|  |  |
| --- | --- |
| eeWrapNone | 줄을 바꾸지 않습니다. |
| eeWrapByChar | 지정된 문자 길이(바이트 단위)로 줄을 바꿉니다. 문자 길이는 [**일반 줄 여백** 텍스트 상자](../../dlg/properties/general/index) 또는 [**따옴표 붙은 줄 여백** 텍스트 상자](../../dlg/properties/general/index)에서 지정할 수 있습니다. |
| eeWrapByWindow | 창 너비에 따라 줄을 바꿉니다. 창 크기가 바뀌면 줄 바꿈 위치도 바뀝니다. |
| eeWrapByPage | 인쇄된 페이지 너비에 따라 줄을 바꿉니다. |

## 참고

`nMode`가 위의 값 중 하나가 아니면 오류가 발생합니다.

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.General.WrapMode = eeWrapByWindow;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
