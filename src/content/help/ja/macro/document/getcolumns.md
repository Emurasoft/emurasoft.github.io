# GetColumns メソッド (Document オブジェクト)

CSV モードで列の数を取得します。文書が CSV モードでない場合は、0 を返します。

### \[JavaScript\]

```javascript
n = document.GetColumns();
```

### \[VBScript\]

```vbscript
n = document.GetColumns()
```

## 例

### \[JavaScript\]

次の例では、2 行目のすべてのセルを表示します。

```javascript
str = "";
nColumns = document.GetColumns();
for( i = 1; i <= nColumns; i++ ) {
	str += document.GetCell( 2, i, eeCellIncludeNone ) + "\r\n";
}
alert( str );
```

## バージョン

EmEditor Professional Version 14.7 以上で利用できます。
