# NoWrap 속성 (Config 개체)

[NoWrapProp 개체](../no_wrap_prop/index)를 검색합니다.

### \[JavaScript\]

```javascript
obj = object.NoWrap;
```

### \[VBScript\]

```vbscript
Set obj = object.NoWrap
```

## 예시

### \[JavaScript\]

다음 예시는 줄 끝에서 나누지 않을 단어를 추가합니다.

```javascript
cfg = document.Config;
cfg.NoWrap.Enabled = true;
cfg.NoWrap.List.Add( "New York", true );
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
