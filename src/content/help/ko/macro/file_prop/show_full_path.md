# ShowFullPath 속성 (FileProp 개체)

창의 제목에 파일의 전체 경로를 표시할지 여부를 지정합니다. 구성 속성의 [**파일** 페이지](../../dlg/properties/file/index)에 있는 **전체 경로와 함께 파일 이름 보이기** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.ShowFullPath;
object.ShowFullPath = b;
```

### \[VBScript\]

```vbscript
b = object.ShowFullPath
object.ShowFullPath = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.File.ShowFullPath = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
