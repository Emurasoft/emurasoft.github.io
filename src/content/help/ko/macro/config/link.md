# Link 속성 (Config 개체)

[LinkProp 개체](../link_prop/index)를 검색합니다.

### \[JavaScript\]

```javascript
obj = object.Link;
```

### \[VBScript\]

```vbscript
Set obj = object.Link
```

## 예시

### \[JavaScript\]

다음 예시는 두 번 클릭해야만 링크가 열리게 합니다.

```javascript
cfg = document.Config;
cfg.Link.DoubleClickOnly = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
