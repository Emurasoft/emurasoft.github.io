# Italic 속성 (FontItem 개체)

글꼴을 기울임꼴로 표시할지 여부를 지정합니다.

### \[JavaScript\]

```javascript
b = item.Italic;
item.Italic = b;
```

### \[VBScript\]

```vbscript
b = item.Italic
item.Italic = b
```

## 예시

### \[JavaScript\]

다음 예시는 일반 글꼴이 기울임꼴로 표시되지 않게 합니다.

```javascript
cfg = document.Config;
cfg.Font.DisplayList.Item( eeFontNormal ).Italic = false;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
