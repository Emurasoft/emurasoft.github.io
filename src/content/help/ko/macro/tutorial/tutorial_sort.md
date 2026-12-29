# 줄 정렬 및 중복된 줄 삭제 (튜토리얼)

다음 매크로는 중복된 줄을 삭제하고 나머지 줄을 A부터 Z까지의 순서로 정렬합니다.

```javascript
document.DeleteDuplicates();
document.Sort( "A+", eeSortIgnoreCase );
```

[`Sort` 메서드](../document/sort)의 첫 번째 매개 변수는 정렬의 종류를 나타내는 문자와 순서를 나타내는 `+` 또는 `-`입니다.

| 값 | 순서 |
| --- | --- |
| `A+` | 텍스트, A부터 Z까지 |
| `N-` | 숫자, 큰 것부터 |
| `D-` | 날짜, 최신 것부터 |
| `L+` | 짧은 줄부터 |
| `O-` | 자주 나타나는 줄부터 |
| `R` | 임의 순서 |

선택한 줄만 정렬하려면 `eeSortSelectionOnly`를 추가합니다.

```javascript
document.Sort( "A+", eeSortSelectionOnly );
```

## CSV 문서를 정렬하려면

문자 앞에 열 번호와 `>`를 씁니다. 다음 매크로는 열 2를 기준으로 정렬한 다음 열 3의 숫자를 기준으로 정렬합니다. 첫 번째 줄에는 열의 이름이 있으므로 맨 위에 그대로 둡니다.

```javascript
document.HeadingLines = 1;
document.Sort( "2>A+,3>N-", 0 );
```

## 중복된 줄을 먼저 확인하려면

다음 매크로는 중복된 줄에 책갈피만 설정합니다. 줄을 확인한 다음 [**책갈피된 줄 삭제**](../../cmd/bookmarks/bookmark_delete)로 삭제할 수 있습니다.

```javascript
n = document.DeleteDuplicates( "", eeBookmark );
alert( "중복된 줄: " + n + "개" );
```

CSV 문서에서는 첫 번째 매개 변수에 `"1"` 또는 `"1,3"`과 같이 비교할 열을 씁니다.

## 한 줄에 있는 단어를 정렬하려면

[`Selection` 개체의 `Sort` 메서드](../selection/sort)는 선택한 텍스트를 나누고 각 부분을 정렬합니다.

```javascript
document.selection.SelectAll();
document.selection.Sort( ", ", "A+", eeRemoveDuplicates );
```

이 매크로는 `cherry, apple, banana, apple`을 `apple, banana, cherry`로 변경합니다.

## 참조

- [줄 또는 CSV 행을 정렬하려면](../../howto/edit/edit_sort)
- [중복된 줄을 제거하려면](../../howto/edit/edit_duplicates)
