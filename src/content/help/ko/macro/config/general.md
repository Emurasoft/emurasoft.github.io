# General 속성 (Config 개체)

[GeneralProp 개체](../general_prop/index)를 검색합니다.

### \[JavaScript\]

```javascript
obj = object.General;
```

### \[VBScript\]

```vbscript
Set obj = object.General
```

## 예시

### \[JavaScript\]

다음 예시는 눈금자와 줄 번호를 표시합니다.

```javascript
cfg = document.Config;
cfg.General.ShowRuler = true;
cfg.General.ShowLineNumbers = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
