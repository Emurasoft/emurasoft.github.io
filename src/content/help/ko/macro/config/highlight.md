# Highlight 속성 (Config 개체)

[HighlightProp 개체](../highlight_prop/index)를 검색합니다.

### \[JavaScript\]

```javascript
obj = object.Highlight;
```

### \[VBScript\]

```vbscript
Set obj = object.Highlight
```

## 예시

### \[JavaScript\]

다음 예시는 강조 표시할 단어를 추가합니다.

```javascript
cfg = document.Config;
cfg.Highlight.Enabled = true;
cfg.Highlight.List.Add( "TODO", 0, true, false, false, true, false, false );
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
