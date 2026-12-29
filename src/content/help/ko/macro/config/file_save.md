# FileSave 속성 (Config 개체)

[FileSaveProp 개체](../file_save_prop/index)를 검색합니다.

### \[JavaScript\]

```javascript
obj = object.FileSave;
```

### \[VBScript\]

```vbscript
Set obj = object.FileSave
```

## 예시

### \[JavaScript\]

다음 예시는 파일을 저장할 때마다 줄 끝의 공백을 삭제하도록 설정합니다.

```javascript
cfg = document.Config;
cfg.FileSave.DeleteSpacesAtEnd = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
