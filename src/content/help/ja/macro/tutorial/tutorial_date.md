# 日付と時刻を処理する (チュートリアル)

JavaScript の `Date` オブジェクトは、日付と時刻を表します。次のマクロは、今日の日付を 2026-01-31 の形式で挿入します。関数 `pad` は、月と日を 2 桁にします。

```javascript
function pad( n ) {
	return n < 10 ? "0" + n : "" + n;
}
function format( d ) {
	return d.getFullYear() + "-" + pad( d.getMonth() + 1 ) + "-" + pad( d.getDate() );
}
document.write( format( new Date() ) );
```

`getMonth` は 1 月の場合に 0 を返すため、マクロでは 1 を加えています。

## 時刻を挿入するには

次のマクロは、2026-01-31 09:05 の形式で日付と時刻を挿入します。

```javascript
function pad( n ) {
	return n < 10 ? "0" + n : "" + n;
}
d = new Date();
document.write( d.getFullYear() + "-" + pad( d.getMonth() + 1 ) + "-" + pad( d.getDate() ) + " " + pad( d.getHours() ) + ":" + pad( d.getMinutes() ) );
```

システムの形式で日付を挿入するには、`document.write( new Date().toLocaleDateString() );` を使用します。

## 日付を計算するには

次のマクロは、30 日後の日付を表示します。

```javascript
d = new Date();
d.setDate( d.getDate() + 30 );
alert( d.toLocaleDateString() );
```

次のマクロは、年末までの残りの日数を表示します。

```javascript
now = new Date();
today = new Date( now.getFullYear(), now.getMonth(), now.getDate() );
end = new Date( now.getFullYear(), 11, 31 );
alert( Math.round( ( end - today ) / ( 24 * 60 * 60 * 1000 ) ) );
```

## 文字列から日付を読み取るには

次のマクロは、2026-01-31 のような形式の日付を選択して実行すると、その曜日を表示します。

```javascript
m = document.selection.Text.match( /(\d+)-(\d+)-(\d+)/ );
if( m ) {
	d = new Date( m[1], m[2] - 1, m[3] );
	alert( [ "日曜日", "月曜日", "火曜日", "水曜日", "木曜日", "金曜日", "土曜日" ][ d.getDay() ] );
}
```

`new Date( "2026-01-31" )` とは書かないでください。JScript は、この形式を認識できません。

## すべての日付の形式を変更するには

次のマクロは、文書全体の日付を、1/31/2026 の形式から 2026-01-31 の形式に変更します。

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

## マクロの実行時間を測定するには

```javascript
start = new Date();
document.Sort( "A+", 0 );
status = ( new Date() - start ) + " ミリ秒";
```

## 関連項目

- [数値範囲表現構文](../../howto/search/number_range_syntax)
- [一致する文字列を抽出、変更する (チュートリアル)](tutorial_matches)
