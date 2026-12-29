# NoFullPathIfNotActive 속성 (FileProp 개체)

창이 활성 상태가 아닐 때 제목에 파일 이름만 표시할지 여부를 지정합니다. 구성 속성의 [**파일** 페이지](../../dlg/properties/file/index)에 있는 **활성화 중이 아닐 경우 전체 경로 제외** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.NoFullPathIfNotActive;
object.NoFullPathIfNotActive = b;
```

### \[VBScript\]

```vbscript
b = object.NoFullPathIfNotActive
object.NoFullPathIfNotActive = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.File.NoFullPathIfNotActive = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
