# File 속성 (Config 개체)

[FileProp 개체](../file_prop/index)를 검색합니다.

### \[JavaScript\]

```javascript
obj = object.File;
```

### \[VBScript\]

```vbscript
Set obj = object.File
```

## 예시

### \[JavaScript\]

다음 예시는 파일을 열 때 EmEditor가 UTF-8과 다른 인코딩을 감지하게 합니다.

```javascript
cfg = document.Config;
cfg.File.DetectUTF8 = true;
cfg.File.DetectAll = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
