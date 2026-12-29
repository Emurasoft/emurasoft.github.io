# TemplateFile 속성 (FileNewProp 개체)

새 파일에 처음부터 넣을 텍스트가 있는 파일을 지정합니다. [`UseTemplate`](use_template) 속성이 true일 때만 사용됩니다. [**새 파일 상세 정보** 대화 상자](../../dlg/properties/file/new_details/index)의 **서식 파일** 텍스트 상자에 해당합니다.

### \[JavaScript\]

```javascript
s = object.TemplateFile;
object.TemplateFile = s;
```

### \[VBScript\]

```vbscript
s = object.TemplateFile
object.TemplateFile = s
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.FileNew.TemplateFile = "C:\\Work\\template.txt";
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
