# TabsAsSpaces 속성 (FileSaveProp 개체)

파일을 저장할 때 탭을 공백으로 변환할지 여부를 지정합니다. [**저장 세부 정보** 대화 상자](../../dlg/properties/file/save_details/index)의 **탭을 공백으로 저장** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.TabsAsSpaces;
object.TabsAsSpaces = b;
```

### \[VBScript\]

```vbscript
b = object.TabsAsSpaces
object.TabsAsSpaces = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.FileSave.TabsAsSpaces = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
