# Value 속성 (Filter 개체)

검색할 문자열을 지정합니다.

### \[JavaScript\]

```javascript
s = item.Value;
item.Value = s;
```

### \[VBScript\]

```vbscript
s = item.Value
item.Value = s
```

## 예시

### \[JavaScript\]

다음 예시는 문서의 모든 필터의 문자열을 표시합니다.

```javascript
fs = document.filters;
str = "";
for( i = 1; i <= fs.Count; i++ ) {
	str += fs.Item( i ).Value + "\r\n";
}
alert( str );
```

## 버전

EmEditor Professional 버전 16.0 이상에서 지원됩니다.
