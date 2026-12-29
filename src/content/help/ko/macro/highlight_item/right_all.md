# RightAll 속성 (HighlightItem 개체)

단어부터 창의 오른쪽 가장자리까지 강조 표시할지 여부를 지정합니다. 구성 속성의 [**강조 표시 (1)** 페이지](../../dlg/properties/highlight1/index)에 있는 **오른쪽 모두 강조 표시** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = item.RightAll;
item.RightAll = b;
```

### \[VBScript\]

```vbscript
b = item.RightAll
item.RightAll = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성에서 강조 표시할 첫 번째 단어의 이 설정을 변경합니다.

```javascript
cfg = document.Config;
if( cfg.Highlight.List.Count > 0 ) {
	cfg.Highlight.List.Item( 1 ).RightAll = true;
	cfg.Save();
}
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
