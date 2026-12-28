# 일치하는 문자열 수집 및 변경 (튜토리얼)

[정규식](../../howto/search/search_regexp)과 일치하는 문자열을 모으려면 JavaScript의 `match` 메서드를 사용합니다. 다음 매크로는 문서에 있는 모든 전자 메일 주소의 목록을 새 문서에 만듭니다.

```javascript
list = document.Text.match( /[\w.+-]+@[\w-]+(\.[\w-]+)+/g );
if( list ) {
	editor.NewFile();
	document.write( list.join( "\r\n" ) );
}
else {
	alert( "찾을 수 없습니다." );
}
```

## 일치하는 문자열을 계산하여 변경하려면

JavaScript의 `replace` 메서드는 일치하는 문자열마다 함수를 호출할 수 있습니다. 함수는 새 텍스트를 반환합니다. 다음 매크로는 선택 영역에 있는 모든 숫자를 두 배로 만듭니다.

```javascript
str = document.selection.Text;
document.selection.Text = str.replace( /\d+/g, function( strNumber ) {
	return parseInt( strNumber, 10 ) * 2;
} );
```

EmEditor에서는 매크로 없이도 이 작업을 할 수 있습니다. [바꾸기 식 구문](../../howto/search/replacement_expression_syntax)을 참조하십시오.

## EmEditor의 정규식을 사용하려면

JavaScript의 정규식은 EmEditor의 정규식과 다릅니다. EmEditor의 정규식을 사용하려면 [`Regex` 개체](../regex/index)를 사용합니다.

```javascript
re = editor.regex;
re.Pattern = "(\\w+) (\\d+)";
m = re.Find( document.GetLine( 1 ) );
if( m ) {
	alert( m.Item( 1 ).Value + " = " + m.Item( 2 ).Value );
}
```

`Item( 0 )`은 일치하는 문자열 전체이고, `Item( 1 )`은 첫 번째 괄호와 일치하는 부분입니다. 그다음 번호도 마찬가지입니다.

## 팁

`document.Text`는 문서 전체를 메모리로 읽습니다. 매우 큰 파일에서는 `eeFindExtract`를 지정한 [`Find` 메서드](../selection/selection_find)를 사용하십시오. 일치하는 문자열이 새 문서에 기록됩니다.

```javascript
document.selection.Find( "\\d+", eeFindExtract | eeFindMatchedOnly | eeFindReplaceRegExp );
```
