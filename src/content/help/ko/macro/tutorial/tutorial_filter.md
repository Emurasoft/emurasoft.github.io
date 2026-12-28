# 줄 필터링 (튜토리얼)

[`Filter` 메서드](../document/filter)는 [필터 도구 모음](../../howto/search/search_filter)과 마찬가지로 문자열이 포함된 줄만 표시합니다.

다음 매크로는 "error"가 포함된 줄을 표시하되 "test"가 포함된 줄은 표시하지 않습니다.

```javascript
document.Filter( "error", 0, 0 );
document.Filter( "test", 0, eeFindKeepPrevious | eeFindNegative );
```

두 번째 줄에서는 첫 번째 필터가 제거되지 않도록 `eeFindKeepPrevious`를 사용합니다.

모든 줄을 다시 표시하려면 다음과 같이 합니다.

```javascript
document.Filter( "", 0, 0 );
```

## 줄을 새 문서에 복사하려면

다음 매크로는 "error"가 포함된 줄을 새 문서에 씁니다. 필터는 필요하지 않습니다.

```javascript
n = document.selection.Find( "error", eeFindExtract | eeFindLineOnly );
alert( n );
```

## 줄을 삭제하려면

다음 매크로는 "error"가 포함된 모든 줄을 개행 문자와 함께 삭제합니다.

```javascript
document.selection.Replace( "^.*error.*\\n", "", eeReplaceAll | eeFindReplaceRegExp );
```

여러 조건을 한 번에 사용하려면 [`Filters` 컬렉션](../filters/index)을 참조하십시오.
