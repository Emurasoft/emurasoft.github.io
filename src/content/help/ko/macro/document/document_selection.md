# selection 속성 (Document 개체)

[Selection 개체](../selection/index)를 검색합니다.

### \[JavaScript\]

```javascript
sel = document.selection;
```

### \[VBScript\]

```vbscript
Set sel = document.selection
```

## 예시

### \[JavaScript\]

다음 예시는 현재 줄을 선택하고 그 텍스트를 표시합니다.

```javascript
sel = document.selection;
sel.SelectLine();
alert( sel.Text );
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
