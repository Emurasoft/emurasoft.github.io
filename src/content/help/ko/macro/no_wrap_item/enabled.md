# Enabled 속성 (NoWrapItem 개체)

단어를 한 줄에 유지할지 여부를 지정합니다.

### \[JavaScript\]

```javascript
b = item.Enabled;
item.Enabled = b;
```

### \[VBScript\]

```vbscript
b = item.Enabled
item.Enabled = b
```

## 예시

### \[JavaScript\]

다음 예시는 단어를 추가한 다음 끕니다.

```javascript
cfg = document.Config;
cfg.NoWrap.List.Add( "New York", true );
cfg.NoWrap.List.Item( "New York" ).Enabled = false;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
