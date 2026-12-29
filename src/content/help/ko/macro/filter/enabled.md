# Enabled 속성 (Filter 개체)

이 필터가 켜져 있는지 여부를 지정합니다.

### \[JavaScript\]

```javascript
b = item.Enabled;
item.Enabled = b;
```

### \[VBScript\]

```vbscript
b = item.Enabled
item.Enabled = b
```

## 예시

### \[JavaScript\]

다음 예시는 첫 번째 필터를 끄고 목록에는 남겨 둡니다.

```javascript
fs = document.filters;
fs.Item( 1 ).Enabled = false;
document.filters = fs;
```

## 버전

EmEditor Professional 버전 16.0 이상에서 지원됩니다.
