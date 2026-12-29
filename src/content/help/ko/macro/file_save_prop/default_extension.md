# DefaultExtension 속성 (FileSaveProp 개체)

다른 이름으로 저장 대화 상자에서 확장자를 입력하지 않으면 EmEditor가 추가할 확장자를 지정합니다. 구성 속성의 [**파일** 페이지](../../dlg/properties/file/index)에 있는 **기본 확장자** 텍스트 상자에 해당합니다.

### \[JavaScript\]

```javascript
s = object.DefaultExtension;
object.DefaultExtension = s;
```

### \[VBScript\]

```vbscript
s = object.DefaultExtension
object.DefaultExtension = s
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.FileSave.DefaultExtension = "txt";
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
