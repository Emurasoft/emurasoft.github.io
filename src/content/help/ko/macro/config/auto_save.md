# AutoSave 속성 (Config 개체)

[AutoSaveProp 개체](../auto_save_prop/index)를 검색합니다.

### \[JavaScript\]

```javascript
obj = object.AutoSave;
```

### \[VBScript\]

```vbscript
Set obj = object.AutoSave
```

## 예시

### \[JavaScript\]

다음 예시는 5분마다 자동 저장하도록 설정합니다.

```javascript
cfg = document.Config;
cfg.AutoSave.Enabled = true;
cfg.AutoSave.Interval = 5;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
