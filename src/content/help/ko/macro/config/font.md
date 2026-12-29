# Font 속성 (Config 개체)

[FontProp 개체](../font_prop/index)를 검색합니다.

### \[JavaScript\]

```javascript
obj = object.Font;
```

### \[VBScript\]

```vbscript
Set obj = object.Font
```

## 예시

### \[JavaScript\]

다음 예시는 일반 글꼴의 크기를 변경합니다.

```javascript
cfg = document.Config;
cfg.Font.DisplayList.Item( eeFontNormal ).Size = 12;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
