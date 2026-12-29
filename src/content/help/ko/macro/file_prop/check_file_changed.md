# CheckFileChanged 속성 (FileProp 개체)

열려 있는 파일을 다른 프로그램이 변경했을 때 EmEditor가 수행할 동작을 지정합니다. 구성 속성의 [**파일** 페이지](../../dlg/properties/file/index)에 있는 **다른 프로그램에 의해 변경됨** 드롭다운 목록 상자에 해당합니다.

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

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.File.CheckFileChanged = 2;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
