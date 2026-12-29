# Name 속성 (Csv 개체)

현재 Csv 개체의 이름을 검색하거나 설정합니다. 이름은 1자에서 39자 사이여야 합니다.

### \[JavaScript\]

```javascript
s = object.Name;
object.Name = s;
```

### \[VBScript\]

```vbscript
s = object.Name
object.Name = s
```

## 예시

### \[JavaScript\]

다음 예시는 현재 문서의 CSV 형식의 이름을 표시합니다.

```javascript
if( document.GetColumns() == 0 ) {
	alert( "Not in a CSV mode" );
}
else {
	alert( document.Csv.Name );
}
```

## 버전

EmEditor Professional 버전 15.2 이상에서 지원됩니다.
