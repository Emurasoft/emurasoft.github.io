# filters 속성 (Document 개체)

[`Filters` 컬렉션](../filters/index)을 검색하거나 설정합니다.

### \[JavaScript\]

```javascript
fs = document.filters;
document.filters = fs;
```

### \[VBScript\]

```vbscript
Set fs = document.filters
document.filters = fs
```

## 참고

이 속성은 필터의 복사본을 반환합니다. 컬렉션을 변경한 후 이 속성에 다시 할당하십시오.

## 예시

### \[JavaScript\]

다음 예시는 "apple"이 포함되어 있고 "10"이 포함되어 있지 않은 줄만 표시합니다.

```javascript
fs = document.filters;
fs.Clear();
fs.Add( "apple", true );
fs.Add( "10", true, 0, eeFindNegative );
document.filters = fs;
```

## 버전

EmEditor Professional 버전 16.0 이상에서 지원됩니다.
