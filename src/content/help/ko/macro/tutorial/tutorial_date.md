# 날짜와 시간 다루기 (튜토리얼)

JavaScript의 `Date` 개체에는 날짜와 시간이 들어 있습니다. 다음 매크로는 오늘 날짜를 2026-01-31 형식으로 삽입합니다. 함수 `pad`는 월과 일을 두 자리로 만듭니다.

```javascript
function pad( n ) {
	return n < 10 ? "0" + n : "" + n;
}
function format( d ) {
	return d.getFullYear() + "-" + pad( d.getMonth() + 1 ) + "-" + pad( d.getDate() );
}
document.write( format( new Date() ) );
```

`getMonth`는 1월이면 0을 반환하므로 매크로에서 1을 더합니다.

## 시간을 삽입하려면

다음 매크로는 2026-01-31 09:05와 같이 날짜와 시간을 삽입합니다.

```javascript
function pad( n ) {
	return n < 10 ? "0" + n : "" + n;
}
d = new Date();
document.write( d.getFullYear() + "-" + pad( d.getMonth() + 1 ) + "-" + pad( d.getDate() ) + " " + pad( d.getHours() ) + ":" + pad( d.getMinutes() ) );
```

시스템의 형식으로 날짜를 삽입하려면 `document.write( new Date().toLocaleDateString() );`을 사용합니다.

## 날짜를 계산하려면

다음 매크로는 30일 후의 날짜를 표시합니다.

```javascript
d = new Date();
d.setDate( d.getDate() + 30 );
alert( d.toLocaleDateString() );
```

다음 매크로는 올해 말까지 며칠 남았는지 표시합니다.

```javascript
now = new Date();
today = new Date( now.getFullYear(), now.getMonth(), now.getDate() );
end = new Date( now.getFullYear(), 11, 31 );
alert( Math.round( ( end - today ) / ( 24 * 60 * 60 * 1000 ) ) );
```

## 텍스트에서 날짜를 읽으려면

다음 매크로는 2026-01-31과 같이 선택한 날짜의 요일을 표시합니다.

```javascript
m = document.selection.Text.match( /(\d+)-(\d+)-(\d+)/ );
if( m ) {
	d = new Date( m[1], m[2] - 1, m[3] );
	alert( [ "일요일", "월요일", "화요일", "수요일", "목요일", "금요일", "토요일" ][ d.getDay() ] );
}
```

`new Date( "2026-01-31" )`로 쓰지 마십시오. JScript는 이 형식을 인식하지 못합니다.

## 모든 날짜의 형식을 변경하려면

다음 매크로는 문서 전체에서 1/31/2026 형식의 날짜를 2026-01-31 형식으로 변경합니다.

```javascript
function pad( str ) {
	return str.length < 2 ? "0" + str : str;
}
str = document.Text;
document.selection.SelectAll();
document.selection.Text = str.replace( /\b(\d{1,2})\/(\d{1,2})\/(\d{4})\b/g, function( all, month, day, year ) {
	return year + "-" + pad( month ) + "-" + pad( day );
} );
```

## 매크로의 실행 시간을 측정하려면

```javascript
start = new Date();
document.Sort( "A+", 0 );
status = ( new Date() - start ) + " ms";
```

## 참조

- [숫자 범위 식 구문](../../howto/search/number_range_syntax)
- [일치하는 문자열 수집 및 변경 (튜토리얼)](tutorial_matches)
