# Folder 속성 (AutoSaveProp 개체)

자동 저장된 파일을 넣을 폴더를 지정합니다. [`SaveToFolder`](save_to_folder) 속성이 true일 때만 사용됩니다. 구성 속성의 [**자동 저장** 페이지](../../dlg/properties/autosave/index)에 있는 **자동 저장 폴더** 텍스트 상자에 해당합니다.

### \[JavaScript\]

```javascript
s = object.Folder;
object.Folder = s;
```

### \[VBScript\]

```vbscript
s = object.Folder
object.Folder = s
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.AutoSave.Folder = "C:\\AutoSave";
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
