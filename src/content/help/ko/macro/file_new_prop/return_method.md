# ReturnMethod 속성 (FileNewProp 개체)

새 파일의 개행 문자를 지정합니다. [**새 파일 상세 정보** 대화 상자](../../dlg/properties/file/new_details/index)의 **개행 문자** 드롭다운 목록 상자에 해당합니다.

### \[JavaScript\]

```javascript
n = object.ReturnMethod;
object.ReturnMethod = n;
```

### \[VBScript\]

```vbscript
n = object.ReturnMethod
object.ReturnMethod = n
```

## 매개 변수

`n`

다음 값 중 하나를 지정합니다.

|  |  |
| --- | --- |
| eeCrAndLf | CR+LF |
| eeCrOnly | CR만 |
| eeLfOnly | LF만 |

`n`이 위의 값 중 하나가 아니면 오류가 발생합니다.

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.FileNew.ReturnMethod = eeLfOnly;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
