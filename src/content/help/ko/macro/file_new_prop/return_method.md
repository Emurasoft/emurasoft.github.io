# ReturnMethod 속성 (FileNewProp 개체)

[**새 파일 상세 정보** 대화 상자](../../dlg/properties/file/new_details/index)의 **줄 바꿈 방법** 드롭다운 목록 상자에 해당합니다.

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

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
