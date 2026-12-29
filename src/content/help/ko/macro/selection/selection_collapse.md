# Collapse 메서드 (Selection 개체)

선택 영역을 활성 지점으로 축소합니다.

### \[JavaScript\]

```javascript
document.selection.Collapse();
```

### \[VBScript\]

```vbscript
document.selection.Collapse
```

## 예시

### \[JavaScript\]

다음 예시는 단어를 선택하여 읽은 다음 선택을 취소합니다.

```javascript
document.selection.SelectWord();
str = document.selection.Text;
document.selection.Collapse();
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
