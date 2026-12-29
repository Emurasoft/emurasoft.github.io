# 숫자 다루기 (튜토리얼)

## 텍스트와 숫자

문서의 텍스트는 숫자로만 되어 있어도 항상 문자열입니다. `+`는 문자열을 연결하므로 `"10" + 5`는 `"105"`가 됩니다. 먼저 문자열을 숫자로 변환하십시오.

```javascript
str = "10";
alert( parseInt( str, 10 ) + 5 );
```

소수점이 있는 숫자에는 `parseFloat`를 사용합니다. 문자열이 숫자가 아니면 결과는 `NaN`입니다. 이를 확인하려면 `isNaN`을 사용합니다.

## 번호를 삽입하려면

다음 매크로는 처음 10줄의 시작 부분에 1부터 10까지의 번호를 씁니다.

```javascript
document.selection.StartOfDocument();
document.Numbering( "1. ", "1", 10 );
```

두 번째 값은 줄마다 증가하는 값입니다. 다른 옵션은 [`Numbering` 메서드](../document/numbering)를 참조하십시오.

## 모든 숫자를 변경하려면

다음 매크로는 선택한 텍스트에 있는 숫자를 변경합니다. 함수는 숫자를 하나씩 받아 새 텍스트를 반환합니다. 처음 세 매크로는 정수용입니다. 소수점 뒤의 숫자도 변경하므로 주의하십시오.

각 숫자에 1을 더하려면 다음과 같이 합니다.

```javascript
str = document.selection.Text;
document.selection.Text = str.replace( /\d+/g, function( n ) {
	return parseInt( n, 10 ) + 1;
} );
```

007과 같이 각 숫자를 세 자리 이상으로 쓰려면 다음과 같이 합니다.

```javascript
str = document.selection.Text;
document.selection.Text = str.replace( /\d+/g, function( n ) {
	while( n.length < 3 ) {
		n = "0" + n;
	}
	return n;
} );
```

1,234,567과 같이 세 자리마다 쉼표를 넣으려면 다음과 같이 합니다.

```javascript
str = document.selection.Text;
document.selection.Text = str.replace( /\d+/g, function( n ) {
	return n.replace( /(\d)(?=(\d{3})+$)/g, "$1," );
} );
```

각 가격을 소수점 아래 두 자리로 반올림하려면 다음과 같이 합니다.

```javascript
str = document.selection.Text;
document.selection.Text = str.replace( /\d+\.\d+/g, function( n ) {
	return parseFloat( n ).toFixed( 2 );
} );
```

## 10진수와 16진수를 서로 변환하려면

```javascript
alert( ( 255 ).toString( 16 ) );
alert( parseInt( "ff", 16 ) );
```

## 가장 큰 숫자를 찾으려면

```javascript
list = document.Text.match( /\d+/g );
if( list ) {
	max = 0;
	for( i = 0; i < list.length; i++ ) {
		max = Math.max( max, parseInt( list[i], 10 ) );
	}
	alert( max );
}
```

## 임의의 숫자를 삽입하려면

다음 매크로는 1부터 100까지의 숫자 중 하나를 삽입합니다.

```javascript
document.write( Math.floor( Math.random() * 100 ) + 1 );
```

## 참조

- [일치하는 문자열 수집 및 변경 (튜토리얼)](tutorial_matches)
- [바꾸기 식 구문](../../howto/search/replacement_expression_syntax)
