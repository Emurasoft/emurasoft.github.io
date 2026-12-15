# ReturnMethod 속성 (FileSaveProp 개체)

[**저장 세부 정보** 대화 상자](../../dlg/properties/file/save_details/index)의 **줄 바꿈 방법** 드롭다운 목록 상자에 해당합니다.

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

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
