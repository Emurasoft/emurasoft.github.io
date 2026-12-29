# Remove 메서드 (Filters 컬렉션)

목록에서 필터를 제거합니다.

### \[JavaScript\]

```javascript
list.Remove( Index );
```

### \[VBScript\]

```vbscript
list.Remove Index
```

## 매개 변수

`Index`

항목의 인덱스를 1부터 시작하는 정수로 지정합니다.

## 예시

### \[JavaScript\]

다음 예시는 마지막 필터를 제거합니다.

```javascript
fs = document.filters;
if( fs.Count > 0 ) {
	fs.Remove( fs.Count );
	document.filters = fs;
}
```

## 버전

EmEditor Professional 버전 16.0 이상에서 지원됩니다.
