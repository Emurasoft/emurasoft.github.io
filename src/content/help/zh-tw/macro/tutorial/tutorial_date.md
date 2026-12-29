# 處理日期和時間 (教學)

JavaScript 的 `Date` 物件包含日期和時間。下列巨集會以 2026-01-31 的格式插入今天的日期。函式 `pad` 會將月和日寫成兩位數：

```javascript
function pad( n ) {
	return n < 10 ? "0" + n : "" + n;
}
function format( d ) {
	return d.getFullYear() + "-" + pad( d.getMonth() + 1 ) + "-" + pad( d.getDate() );
}
document.write( format( new Date() ) );
```

`getMonth` 對一月傳回的值是 0，因此巨集會加上 1。

## 插入時間

此巨集會插入日期和時間，例如 2026-01-31 09:05：

```javascript
function pad( n ) {
	return n < 10 ? "0" + n : "" + n;
}
d = new Date();
document.write( d.getFullYear() + "-" + pad( d.getMonth() + 1 ) + "-" + pad( d.getDate() ) + " " + pad( d.getHours() ) + ":" + pad( d.getMinutes() ) );
```

若要以系統的格式插入日期，請使用 `document.write( new Date().toLocaleDateString() );`。

## 計算日期

此巨集會顯示 30 天後的日期：

```javascript
d = new Date();
d.setDate( d.getDate() + 30 );
alert( d.toLocaleDateString() );
```

此巨集會顯示距離年底還有幾天：

```javascript
now = new Date();
today = new Date( now.getFullYear(), now.getMonth(), now.getDate() );
end = new Date( now.getFullYear(), 11, 31 );
alert( Math.round( ( end - today ) / ( 24 * 60 * 60 * 1000 ) ) );
```

## 從文字讀取日期

此巨集會顯示選取的日期（例如 2026-01-31）是星期幾：

```javascript
m = document.selection.Text.match( /(\d+)-(\d+)-(\d+)/ );
if( m ) {
	d = new Date( m[1], m[2] - 1, m[3] );
	alert( [ "星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六" ][ d.getDay() ] );
}
```

請勿寫成 `new Date( "2026-01-31" )`。JScript 無法解讀此格式。

## 變更所有日期的格式

此巨集會將整個文件中的日期從 1/31/2026 的格式變更為 2026-01-31：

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

## 測量巨集的執行時間

```javascript
start = new Date();
document.Sort( "A+", 0 );
status = ( new Date() - start ) + " ms";
```

## 另請參閱

- [數字範圍運算式語法](../../howto/search/number_range_syntax)
- [收集或變更符合的字串 (教學)](tutorial_matches)
