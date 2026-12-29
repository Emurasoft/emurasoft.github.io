# FileNew 속성 (Config 개체)

[FileNewProp 개체](../file_new_prop/index)를 검색합니다.

### \[JavaScript\]

```javascript
obj = object.FileNew;
```

### \[VBScript\]

```vbscript
Set obj = object.FileNew
```

## 예시

### \[JavaScript\]

다음 예시는 새 파일의 인코딩을 UTF-8로 설정합니다.

```javascript
cfg = document.Config;
cfg.FileNew.Encoding = eeEncodingUTF8;
cfg.FileNew.UnicodeSignature = false;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
