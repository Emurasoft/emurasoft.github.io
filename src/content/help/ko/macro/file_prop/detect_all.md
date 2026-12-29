# DetectAll 속성 (FileProp 개체)

파일을 열 때 사용 가능한 모든 인코딩 중에서 인코딩을 추측할지 여부를 지정합니다. 특히 작은 파일에서는 추측이 틀릴 수 있습니다. 구성 속성의 [**파일** 페이지](../../dlg/properties/file/index)에 있는 **모두 감지** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.DetectAll;
object.DetectAll = b;
```

### \[VBScript\]

```vbscript
b = object.DetectAll
object.DetectAll = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.File.DetectAll = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
