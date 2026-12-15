# CheckFileChanged 속성 (FileProp 개체)

구성 속성의 [**파일** 페이지](../../dlg/properties/file/index)에 있는 **기타 프로그램에 의하여 변경됨** 드롭다운 목록 상자에 해당합니다.

### \[JavaScript\]

```javascript
n = object.CheckFileChanged;
object.CheckFileChanged = n;
```

### \[VBScript\]

```vbscript
n = object.CheckFileChanged
object.CheckFileChanged = n
```

## 매개 변수

`n`

다음 값 중 하나를 지정합니다.

|  |  |
| --- | --- |
| 0 | **무시** |
| 1 | **확인** |
| 2 | **자동 다시 로드** |
| 3 | **잠금 유지** |

`n`이 위의 값 중 하나가 아니면 오류가 발생합니다.

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
