# GetLine メソッド (Document オブジェクト)

指定する行のテキストを取得します。

### \[JavaScript\]

```javascript
str = document.GetLine( yLine [, nFlags ] );
```

### \[VBScript\]

```vbscript
str = document.GetLine( yLine [, nFlags ] )
```

## パラメーター

`yLine`

取得するテキストの行番号を 1 を基底とする値で指定します。

`nFlags`

省略可能。次の値の組み合わせを指定します。何も値が指定されていない場合は、改行コードなしで論理座標が指定されることになります。

|     |     |
| --- | --- |
| eeGetLineView | 表示座標を指定します。 |
| eeGetLineWithNewLines | テキストに改行コードを追加します。 |

## 例

### \[JavaScript\]

次の例では、最初の 3 行を表示します。

```javascript
str = "";
nLines = document.GetLines();
for( y = 1; y <= nLines && y <= 3; y++ ) {
	str += document.GetLine( y ) + "\r\n";
}
alert( str );
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
