# VisibleLinesBelow 속성 (Filters 컬렉션)

일치하는 줄 아래에 표시할 줄 수를 지정합니다.

### \[JavaScript\]

```javascript
n = list.VisibleLinesBelow;
list.VisibleLinesBelow = n;
```

### \[VBScript\]

```vbscript
n = list.VisibleLinesBelow
list.VisibleLinesBelow = n
```

## 참고

값은 0부터 20까지여야 합니다.

## 예시

### \[JavaScript\]

다음 예시는 일치하는 각 줄 아래의 두 줄도 표시합니다.

```javascript
fs = document.filters;
fs.VisibleLinesBelow = 2;
document.filters = fs;
```

## 버전

EmEditor Professional 버전 16.2 이상에서 지원됩니다.
