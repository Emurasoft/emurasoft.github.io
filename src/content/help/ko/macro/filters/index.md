# Filters 컬렉션

Filters 컬렉션은 [Filter 개체](../filter/index)의 컬렉션을 제공합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`Count`](count) | 항목 수를 검색합니다. |
| [`Item`](item) | 지정된 인덱스의 [Filter 개체](../filter/index)를 검색합니다. |
| [`VisibleLinesAbove`](visible_lines_above) | 일치하는 줄 위에 표시할 줄 수를 지정합니다. |
| [`VisibleLinesBelow`](visible_lines_below) | 일치하는 줄 아래에 표시할 줄 수를 지정합니다. |

## 메서드

| 메서드 | 설명 |
| --- | --- |
| [`Add`](add) | 목록의 끝에 필터를 추가합니다. |
| [`AddFind`](add_find) | 컬렉션을 `BatchFind` 또는 `BatchFindInFiles` 메서드에서 사용할 수 있도록 검색할 문자열을 추가합니다. |
| [`AddReplace`](add_replace) | 컬렉션을 `BatchReplace` 또는 `BatchReplaceInFiles` 메서드에서 사용할 수 있도록 검색할 문자열과 바꿀 문자열의 쌍을 추가합니다. |
| [`Clear`](clear) | 컬렉션의 모든 항목을 제거합니다. |
| [`Export`](export) | 컬렉션을 TSV 파일로 내보냅니다. |
| [`Import`](import) | TSV 파일을 컬렉션으로 가져옵니다. |
| [`Remove`](remove) | 목록에서 필터를 제거합니다. |

## 예시

### \[JavaScript\]

```javascript
list = new Enumerator( document.filters );
for( ; !list.atEnd(); list.moveNext() ){
item = list.item();
alert( item.Value );
}
```

### \[VBScript\]

```vbscript
For Each item In document.filters
alert item.Value
Next
```

## 버전

EmEditor Professional 버전 16.0 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
add
add_find
add_replace
clear
count
export
import
item
remove
visible_lines_above
visible_lines_below
```
