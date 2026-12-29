# Wrap 속성 (Config 개체)

[WrapProp 개체](../wrap_prop/index)를 검색합니다.

### \[JavaScript\]

```javascript
obj = object.Wrap;
```

### \[VBScript\]

```vbscript
Set obj = object.Wrap
```

## 예시

### \[JavaScript\]

다음 예시는 줄 끝에서 단어를 나누지 않도록 설정합니다.

```javascript
cfg = document.Config;
cfg.Wrap.WordWrap = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
