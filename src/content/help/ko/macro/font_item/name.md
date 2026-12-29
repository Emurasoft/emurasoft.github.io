# Name 속성 (FontItem 개체)

"Consolas"와 같은 글꼴의 이름을 지정합니다.

### \[JavaScript\]

```javascript
s = item.Name;
item.Name = s;
```

### \[VBScript\]

```vbscript
s = item.Name
item.Name = s
```

## 예시

### \[JavaScript\]

다음 예시는 일반 글꼴을 변경합니다.

```javascript
cfg = document.Config;
item = cfg.Font.DisplayList.Item( eeFontNormal );
item.Name = "Consolas";
item.Size = 11;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
