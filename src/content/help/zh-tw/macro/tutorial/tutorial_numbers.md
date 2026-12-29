# 處理數字 (教學)

## 文字或數字

文件的文字一律是字串，即使只包含數字也一樣。`+` 會連接字串，因此 `"10" + 5` 的結果是 `"105"`。請先將字串轉換為數字：

```javascript
str = "10";
alert( parseInt( str, 10 ) + 5 );
```

如果數字包含小數點，請使用 `parseFloat`。如果字串不是數字，結果會是 `NaN`。若要測試是否為 NaN，請使用 `isNaN`。

## 插入編號

此巨集會在前 10 行的行首寫入 1 到 10 的編號：

```javascript
document.selection.StartOfDocument();
document.Numbering( "1. ", "1", 10 );
```

第二個參數是每一行增加的值。如需其他選項，請參閱 [`Numbering` 方法](../document/numbering)。

## 變更所有數字

下列巨集會變更選取文字中的數字。函式會收到每個數字，並傳回新的文字。前三個巨集適用於整數：這些巨集也會變更小數點後面的數字。

將每個數字加 1：

```javascript
str = document.selection.Text;
document.selection.Text = str.replace( /\d+/g, function( n ) {
	return parseInt( n, 10 ) + 1;
} );
```

將每個數字寫成至少 3 位數，例如 007：

```javascript
str = document.selection.Text;
document.selection.Text = str.replace( /\d+/g, function( n ) {
	while( n.length < 3 ) {
		n = "0" + n;
	}
	return n;
} );
```

每 3 位數加上一個逗號，例如 1,234,567：

```javascript
str = document.selection.Text;
document.selection.Text = str.replace( /\d+/g, function( n ) {
	return n.replace( /(\d)(?=(\d{3})+$)/g, "$1," );
} );
```

將每個價格四捨五入到小數點後 2 位：

```javascript
str = document.selection.Text;
document.selection.Text = str.replace( /\d+\.\d+/g, function( n ) {
	return parseFloat( n ).toFixed( 2 );
} );
```

## 在十進位和十六進位之間轉換

```javascript
alert( ( 255 ).toString( 16 ) );
alert( parseInt( "ff", 16 ) );
```

## 尋找最大的數字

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

## 插入隨機數字

此巨集會插入 1 到 100 之間的數字：

```javascript
document.write( Math.floor( Math.random() * 100 ) + 1 );
```

## 另請參閱

- [收集或變更符合的字串 (教學)](tutorial_matches)
- [取代運算式語法](../../howto/search/replacement_expression_syntax)
