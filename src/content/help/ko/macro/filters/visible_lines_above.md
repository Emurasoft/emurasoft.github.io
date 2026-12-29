# VisibleLinesAbove 속성 (Filters 컬렉션)

일치하는 줄 위에 표시할 줄 수를 지정합니다.

### \[JavaScript\]

```javascript
n = list.VisibleLinesAbove;
list.VisibleLinesAbove = n;
```

### \[VBScript\]

```vbscript
n = list.VisibleLinesAbove
list.VisibleLinesAbove = n
```

## 참고

값은 0부터 20까지여야 합니다.

## 예시

### \[JavaScript\]

다음 예시는 "cherry"가 포함된 줄과 그 위아래의 한 줄씩을 표시합니다.

```javascript
fs = document.filters;
fs.Clear();
fs.Add( "cherry", true );
fs.VisibleLinesAbove = 1;
fs.VisibleLinesBelow = 1;
document.filters = fs;
```

## 버전

EmEditor Professional 버전 16.2 이상에서 지원됩니다.
