# DetectDSV 속성 (FileProp 개체)

파일이 세 번째 CSV 형식이면 세 번째 CSV 모드로 열지 여부를 지정합니다. 구성 속성의 [**파일** 페이지](../../dlg/properties/file/index)에 있는 **감지할 CSV 파일** 목록 상자의 세 번째 CSV 형식에 해당합니다.

### \[JavaScript\]

```javascript
b = object.DetectDSV;
object.DetectDSV = b;
```

### \[VBScript\]

```vbscript
b = object.DetectDSV
object.DetectDSV = b
```

## 참고

이 속성은 **사용자 지정** 대화 상자의 [**CSV** 페이지](../../dlg/customize/csv/index)에서 세 번째로 정의된 CSV 형식에 적용됩니다. 기본적으로 세 번째 CSV 형식은 **세미콜론으로 구분**입니다.

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.File.DetectDSV = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 9.00 이상에서 지원됩니다.
