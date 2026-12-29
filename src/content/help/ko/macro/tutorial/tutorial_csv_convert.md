# CSV 문서를 다른 형식으로 변환 (튜토리얼)

아래의 매크로는 CSV 문서의 셀을 읽고 새 문서에 다른 형식으로 씁니다. 실행하기 전에 CSV 문서를 올바른 CSV 모드로 여십시오. 첫 번째 줄에는 열의 이름이 있어야 합니다.

## HTML 표를 만들려면

```javascript
function escapeHtml( str ) {
	return str.replace( /&/g, "&amp;" ).replace( /</g, "&lt;" ).replace( />/g, "&gt;" );
}
rows = document.GetLines();
cols = document.GetColumns();
str = "<table>\r\n";
for( y = 1; y <= rows; y++ ) {
	if( document.GetLine( y ) == "" ) {
		continue;
	}
	tag = y == 1 ? "th" : "td";
	str += "<tr>";
	for( x = 1; x <= cols; x++ ) {
		str += "<" + tag + ">" + escapeHtml( document.GetCell( y, x, eeCellIncludeNone ) ) + "</" + tag + ">";
	}
	str += "</tr>\r\n";
}
str += "</table>\r\n";
editor.NewFile();
document.write( str );
```

[`GetCell`](../document/getcell)에 eeCellIncludeNone을 지정하면 따옴표를 뺀 셀의 텍스트가 반환됩니다. `escapeHtml`은 HTML에서 특별한 의미가 있는 문자를 변환합니다.

## Markdown 표를 만들려면

```javascript
rows = document.GetLines();
cols = document.GetColumns();
str = "";
for( y = 1; y <= rows; y++ ) {
	if( document.GetLine( y ) == "" ) {
		continue;
	}
	str += "|";
	for( x = 1; x <= cols; x++ ) {
		str += " " + document.GetCell( y, x, eeCellIncludeNone ).replace( /\|/g, "\\|" ) + " |";
	}
	str += "\r\n";
	if( y == 1 ) {
		str += "|";
		for( x = 1; x <= cols; x++ ) {
			str += " --- |";
		}
		str += "\r\n";
	}
}
editor.NewFile();
document.write( str );
```

## JSON을 만들려면

다음 매크로는 첫 번째 줄의 이름을 사용하여 줄마다 개체를 하나씩 씁니다.

```javascript
rows = document.GetLines();
cols = document.GetColumns();
list = [];
for( y = 2; y <= rows; y++ ) {
	if( document.GetLine( y ) == "" ) {
		continue;
	}
	item = {};
	for( x = 1; x <= cols; x++ ) {
		item[ document.GetCell( 1, x, eeCellIncludeNone ) ] = document.GetCell( y, x, eeCellIncludeNone );
	}
	list.push( item );
}
editor.NewFile();
document.write( JSON.stringify( list, null, 2 ) );
```

모든 값은 문자열입니다. 열을 숫자로 쓰려면 `parseFloat`를 사용합니다.

## 팁

- 셀에 개행 문자가 들어 있으면 셀 하나가 여러 줄이 되므로 이러한 매크로는 작동하지 않습니다.
- 쉼표를 탭으로 바꾸는 것처럼 구분 기호만 변경하려면 매크로가 필요하지 않습니다. [CSV로 변환 (복수 항목) 명령](../../cmd/csv/convert_to_sv)을 사용하십시오.

## 참조

- [CSV 다루기 (튜토리얼)](tutorial_csv)
