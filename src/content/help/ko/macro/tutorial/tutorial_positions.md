# 줄, 열 및 위치 (튜토리얼)

많은 메서드에서는 줄 번호(`y`)와 열 번호(`x`)를 사용합니다. 이러한 번호는 대부분 1부터 시작하므로 문서의 시작 부분은 줄 1, 열 1입니다.

다음 매크로는 커서의 위치를 읽고, 문서의 맨 위에 한 줄을 삽입한 다음, 원래 텍스트로 돌아갑니다.

```javascript
x = document.selection.GetActivePointX( eePosLogical );
y = document.selection.GetActivePointY( eePosLogical );
document.selection.StartOfDocument();
document.write( "// 제목\r\n" );
document.selection.SetActivePoint( eePosLogical, x, y + 1 );
```

## 위치의 종류

첫 번째 매개 변수는 번호의 의미를 나타냅니다.

| 값 | 줄 | 열 |
| --- | --- | --- |
| `eePosLogical` | 파일의 줄 번호 | 줄의 시작 부분부터의 문자 수 |
| `eePosView` | 화면의 줄 번호 | 화면의 열 |
| `eePosCellLogical` | 파일의 줄 번호 | CSV 문서의 열 번호 |
| `eePosCellView` | 화면의 줄 번호 | CSV 문서의 열 번호 |

- 대부분의 매크로에서는 `eePosLogical`을 사용하십시오. `GetLine`도 같은 줄 번호를 사용합니다.
- 긴 줄이 줄 바꿈되어 있거나 필터로 일부 줄이 숨겨져 있으면 `eePosView`의 번호는 달라집니다. 탭이나 전각 문자는 화면에서 두 개 이상의 열을 차지합니다.
- 한 종류의 위치를 다른 종류로 변환하려면 [`LogicalToView`](../document/logicaltoview) 및 [`ViewToLogical`](../document/viewtological) 메서드를 사용합니다.

`x`가 줄의 길이보다 크면 `SetActivePoint`는 커서를 줄의 끝으로 이동합니다. 줄이 없으면 커서는 이동하지 않습니다.

## 문자열 안의 위치

JavaScript에서 문자열의 첫 번째 문자는 0이지만 첫 번째 열은 1입니다. `indexOf`의 결과를 열로 사용할 때는 1을 더하십시오.

```javascript
y = document.selection.GetActivePointY( eePosLogical );
n = document.GetLine( y ).indexOf( "TODO" );
if( n != -1 ) {
	document.selection.SetActivePoint( eePosLogical, n + 1, y );
	document.selection.SetActivePoint( eePosLogical, n + 5, y, true );
}
```

이모지와 일부 드문 문자는 문자열과 `eePosLogical`에서 모두 두 자리를 차지합니다.

## 0부터 시작하는 번호

다음 번호는 0부터 시작합니다.

- [`Matches`](../matches/item) 및 [`CharacterRanges`](../character_ranges/item)의 인덱스
- `Match` 개체의 [`FirstIndex`](../match/first_index)
- `Document` 개체의 [`NarrowingTop`](../document/narrowing_top)

`editor.Documents`, `document.filters`와 같은 다른 컬렉션의 인덱스는 1부터 시작합니다.
