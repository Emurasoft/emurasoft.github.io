# Export 메서드 (Filters 컬렉션)

컬렉션을 TSV 파일로 내보냅니다.

### \[JavaScript\]

```javascript
list.Export( strFileName );
```

### \[VBScript\]

```vbscript
list.Export strFileName
```

## 매개 변수

`strFileName`

TSV 파일의 전체 경로를 포함한 파일 이름을 지정합니다.

## 참고

파일에는 각 필터의 Enabled, Value, Column, Flags, Begin, End 속성이 포함됩니다. ExFlags 및 Replace 속성은 내보내지 않습니다. 컬렉션이 비어 있으면 오류가 발생합니다.

## 예시

### \[JavaScript\]

```javascript
var filters = document.filters;
if( filters.Count > 0 ) {
filters.Export( "E:\\Test\\filter.tsv" );
}
```

### \[VBScript\]

```vbscript
Set filters = document.filters
If filters.Count > 0 Then
filters.Export "E:\Test\filter.tsv"
End If
```

## 버전

EmEditor Professional 버전 16.0 이상에서 지원됩니다.
