# ReturnMethod 속성 (FileSaveProp 개체)

파일을 저장할 때 사용할 개행 문자를 지정합니다. [**저장 세부 정보** 대화 상자](../../dlg/properties/file/save_details/index)의 **개행 문자** 드롭다운 목록 상자에 해당합니다.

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
| 0 | 변경 없음 (각 줄의 개행 문자를 유지) |
| 1 | CR+LF |
| 2 | CR만 |
| 3 | LF만 |

`n`이 위의 값 중 하나가 아니면 오류가 발생합니다. 이 값은 eeCrAndLf, eeCrOnly, eeLfOnly 상수와 다릅니다.

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.FileSave.ReturnMethod = 1;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
