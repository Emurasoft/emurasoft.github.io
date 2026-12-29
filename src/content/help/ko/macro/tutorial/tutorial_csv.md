# CSV 다루기 (튜토리얼)

매크로는 [CSV 문서의 셀](../../howto/edit/edit_csv)을 읽고 변경할 수 있습니다. 먼저 CSV 모드로 전환해야 합니다. 매크로를 실행하기 전에 모드를 선택하거나 매크로에서 선택합니다. 다음 코드는 목록의 첫 번째 CSV 형식을 선택합니다. 기본값은 **쉼표로 구분**입니다.

```javascript
editor.ExecuteCommandByID( 22528 );
```

아래의 예시에서는 다음 문서를 사용합니다.

```
Name,City,Sales
Anna,Berlin,120
Marco,Rome,80
John,London,95
```

## 셀을 읽으려면

[`GetCell` 메서드](../document/getcell)에는 줄을 먼저 지정하고 그다음에 열을 지정합니다. 다음 매크로는 열 3의 숫자를 모두 더합니다.

```javascript
nTotal = 0;
nLines = document.GetLines();
for( y = 2; y <= nLines; y++ ) {
	if( document.GetLine( y ) != "" ) {
		nTotal += Number( document.GetCell( y, 3, eeCellIncludeNone ) );
	}
}
alert( nTotal );
```

`eeCellIncludeNone`을 지정하면 따옴표와 구분 기호를 뺀 셀의 내용이 반환됩니다.

## 셀을 변경하려면

```javascript
document.SetCell( 3, 2, "Rome, Italy", eeAutoQuote );
```

`eeAutoQuote`를 지정하면 새 텍스트에 따옴표가 필요한 경우 [`SetCell` 메서드](../document/setcell)가 따옴표를 추가합니다.

## 열 전체를 읽거나 추가하려면

셀을 하나씩 처리하는 것보다 열을 한 번에 처리하는 것이 빠릅니다. 다음 매크로는 열 3의 오른쪽에 매출의 10퍼센트를 계산한 열을 추가합니다.

```javascript
list = document.GetColumn( 3, "\n", eeCellIncludeNone ).split( "\n" );
list[0] = "Tax";
for( i = 1; i < list.length; i++ ) {
	if( list[i] != "" ) {
		list[i] = Number( list[i] ) / 10;
	}
}
document.InsertColumn( 4, list.join( "\n" ), "\n", eeAutoQuote );
```

## 정렬하고 필터링하려면

```javascript
document.HeadingLines = 1;
document.Sort( "3>N-", 0 );
document.Filter( "Berlin", 2, eeFindWholeString );
```

이 매크로는 첫 번째 줄을 맨 위에 고정하고, 열 3의 숫자가 큰 순서로 줄을 정렬한 다음, Berlin의 줄만 표시합니다.

`Join`, `SplitColumn`, `PivotTable`과 같은 다른 메서드는 [`Document` 개체](../document/index)와 [`Editor` 개체](../editor/index)를 참조하십시오.

CSV 문서로 HTML 표, Markdown 표 또는 JSON을 만들려면 [CSV 문서를 다른 형식으로 변환 (튜토리얼)](tutorial_csv_convert)을 참조하십시오.
