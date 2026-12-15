# Import 메서드 (Filters 컬렉션)

TSV 파일을 컬렉션으로 가져옵니다.

### \[JavaScript\]

```javascript
list.Import( strFileName[, bAppend ] );
```

### \[VBScript\]

```vbscript
list.Import strFileName[, bAppend ]
```

## 매개 변수

`strFileName`

TSV 파일의 전체 경로를 포함한 파일 이름을 지정합니다.

`bAppend`

파일을 가져와서 기존 필터에 필터를 추가할지 여부를 지정합니다. 생략하면 False로 간주됩니다.

## 예시

### \[JavaScript\]

```javascript
var filters = document.filters;
filters.Import( "E:\\Test\\filter.tsv" );
document.filters = filters;
```

### \[VBScript\]

```vbscript
Set filters = document.filters
filters.Import "E:\\Test\\filter.tsv"
document.filters = filters
```

## 버전

EmEditor Professional 버전 16.0 이상에서 지원됩니다.
