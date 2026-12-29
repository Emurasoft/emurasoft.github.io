# 处理日期和时间 (教程)

JavaScript 的 `Date` 对象包含日期和时间。下面的宏以 2026-01-31 的格式插入今天的日期。函数 `pad` 将月和日写成两位数：

```javascript
function pad( n ) {
	return n < 10 ? "0" + n : "" + n;
}
function format( d ) {
	return d.getFullYear() + "-" + pad( d.getMonth() + 1 ) + "-" + pad( d.getDate() );
}
document.write( format( new Date() ) );
```

`getMonth` 对一月返回 0，因此宏会加上 1。

## 插入时间

下面的宏插入日期和时间，例如 2026-01-31 09:05：

```javascript
function pad( n ) {
	return n < 10 ? "0" + n : "" + n;
}
d = new Date();
document.write( d.getFullYear() + "-" + pad( d.getMonth() + 1 ) + "-" + pad( d.getDate() ) + " " + pad( d.getHours() ) + ":" + pad( d.getMinutes() ) );
```

要以系统的格式插入日期，请使用 `document.write( new Date().toLocaleDateString() );`。

## 计算日期

下面的宏显示 30 天后的日期：

```javascript
d = new Date();
d.setDate( d.getDate() + 30 );
alert( d.toLocaleDateString() );
```

下面的宏显示距离年底还有多少天：

```javascript
now = new Date();
today = new Date( now.getFullYear(), now.getMonth(), now.getDate() );
end = new Date( now.getFullYear(), 11, 31 );
alert( Math.round( ( end - today ) / ( 24 * 60 * 60 * 1000 ) ) );
```

## 从文本中读取日期

下面的宏显示所选日期（例如 2026-01-31）是星期几：

```javascript
m = document.selection.Text.match( /(\d+)-(\d+)-(\d+)/ );
if( m ) {
	d = new Date( m[1], m[2] - 1, m[3] );
	alert( [ "星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六" ][ d.getDay() ] );
}
```

请不要写成 `new Date( "2026-01-31" )`。JScript 无法识别这种格式。

## 更改所有日期的格式

下面的宏将整个文档中的日期从 1/31/2026 的形式更改为 2026-01-31：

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

## 测量宏的运行时间

```javascript
start = new Date();
document.Sort( "A+", 0 );
status = ( new Date() - start ) + " ms";
```

## 另请参阅

- [数字范围表达式语法](../../howto/search/number_range_syntax)
- [收集或更改匹配的字符串 (教程)](tutorial_matches)
