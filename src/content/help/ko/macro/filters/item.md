# Item 속성 (Filters 컬렉션)

지정된 인덱스의 [Filter 개체](../filter/index)를 검색합니다.

### \[JavaScript\]

```javascript
item = list.Item( Index );
```

### \[VBScript\]

```vbscript
Set item = list.Item( Index )
```

## 매개 변수

`Index`

항목의 인덱스를 1부터 시작하는 정수로 지정합니다.

## 예시

### \[JavaScript\]

다음 예시는 모든 필터의 문자열을 표시합니다.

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
