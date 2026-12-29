# ShowUserDefinedGuides 속성 (MarkProp 개체)

사용자가 정의한 세로선을 표시할지 여부를 지정합니다. 구성 속성의 [**편집 기호** 페이지](../../dlg/properties/marks/index)에 있는 **사용자 지정 가이드 보이기** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.ShowUserDefinedGuides;
object.ShowUserDefinedGuides = b;
```

### \[VBScript\]

```vbscript
b = object.ShowUserDefinedGuides
object.ShowUserDefinedGuides = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Mark.ShowUserDefinedGuides = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 14.2.0 이상에서 지원됩니다.
