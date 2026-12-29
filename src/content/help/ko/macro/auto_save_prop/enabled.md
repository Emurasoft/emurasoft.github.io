# Enabled 속성 (AutoSaveProp 개체)

일정한 간격으로 문서를 자동으로 저장할지 여부를 지정합니다. 구성 속성의 [**자동 저장** 페이지](../../dlg/properties/autosave/index)에 있는 **자동 저장** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.Enabled;
object.Enabled = b;
```

### \[VBScript\]

```vbscript
b = object.Enabled
object.Enabled = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.AutoSave.Enabled = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
