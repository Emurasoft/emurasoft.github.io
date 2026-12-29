# InsideTag 속성 (HighlightItem 개체)

태그 안에 있는 경우에만 단어를 강조 표시할지 여부를 지정합니다. 구성 속성의 [**강조 표시 (1)** 페이지](../../dlg/properties/highlight1/index)에 있는 **태그 내부만** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = item.InsideTag;
item.InsideTag = b;
```

### \[VBScript\]

```vbscript
b = item.InsideTag
item.InsideTag = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성에서 강조 표시할 첫 번째 단어의 이 설정을 변경합니다.

```javascript
cfg = document.Config;
if( cfg.Highlight.List.Count > 0 ) {
	cfg.Highlight.List.Item( 1 ).InsideTag = true;
	cfg.Save();
}
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
