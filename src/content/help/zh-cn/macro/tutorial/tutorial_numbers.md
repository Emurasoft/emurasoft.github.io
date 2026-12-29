# 处理数字 (教程)

## 文本还是数字

文档中的文本始终是字符串，即使只包含数字也是如此。`+` 会连接字符串，因此 `"10" + 5` 的结果是 `"105"`。请先将字符串转换为数字：

```javascript
str = "10";
alert( parseInt( str, 10 ) + 5 );
```

对于带小数点的数字，请使用 `parseFloat`。如果字符串不是数字，结果为 `NaN`。要检查这种情况，请使用 `isNaN`。

## 插入数字

下面的宏在前 10 行的开头写上数字 1 到 10：

```javascript
document.selection.StartOfDocument();
document.Numbering( "1. ", "1", 10 );
```

第二个参数是每行增加的数值。有关其他选项，请参阅 [`Numbering` 方法](../document/numbering)。

## 更改所有数字

以下各宏更改所选文本中的数字。函数会获取每个数字，并返回新的文本。前三个宏用于整数：它们也会更改小数点后的数字。

将每个数字加 1：

```javascript
str = document.selection.Text;
document.selection.Text = str.replace( /\d+/g, function( n ) {
	return parseInt( n, 10 ) + 1;
} );
```

将每个数字写成至少 3 位，例如 007：

```javascript
str = document.selection.Text;
document.selection.Text = str.replace( /\d+/g, function( n ) {
	while( n.length < 3 ) {
		n = "0" + n;
	}
	return n;
} );
```

每 3 位数字加一个逗号，例如 1,234,567：

```javascript
str = document.selection.Text;
document.selection.Text = str.replace( /\d+/g, function( n ) {
	return n.replace( /(\d)(?=(\d{3})+$)/g, "$1," );
} );
```

将每个价格四舍五入到小数点后 2 位：

```javascript
str = document.selection.Text;
document.selection.Text = str.replace( /\d+\.\d+/g, function( n ) {
	return parseFloat( n ).toFixed( 2 );
} );
```

## 在十进制和十六进制之间转换

```javascript
alert( ( 255 ).toString( 16 ) );
alert( parseInt( "ff", 16 ) );
```

## 查找最大的数字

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

## 插入随机数

下面的宏插入一个 1 到 100 之间的数字：

```javascript
document.write( Math.floor( Math.random() * 100 ) + 1 );
```

## 另请参阅

- [收集或更改匹配的字符串 (教程)](tutorial_matches)
- [替换表达式语法](../../howto/search/replacement_expression_syntax)
