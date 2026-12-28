# GetCell メソッド (Document オブジェクト)

CSV モードで指定するセルのテキストを取得します。

### \[JavaScript\]

```javascript
str = document.GetCell( yLine, iColumn, flags );
```

### \[VBScript\]

```vbscript
str = document.GetCell( yLine, iColumn, flags )
```

## パラメーター

`yLine`

取得するテキストの行番号を 1 を基底とする値で指定します。

`iColumn`

取得するテキストの列のインデックスを 1 を基底とする値で指定します。

`flags`

次のいずれかの値を指定します。省略すると、eeCellIncludeNone が指定されます。

|     |     |
| --- | --- |
| eeCellIncludeNone | 出力テキストには囲む2重引用符も区切り文字列も含まれません。 |
| eeCellIncludeQuotes | 出力テキストには囲む2重引用符が含まれますが、区切り文字列は含まれません。 |
| eeCellIncludeQuotesAndDelimiter | 出力テキストには囲む2重引用符も区切り文字列も含まれます。 |

## 例

### \[JavaScript\]

次の例では、2 行目、1 列目のセルを表示します。

```javascript
str = document.GetCell( 2, 1, eeCellIncludeNone );
alert( str );
```

## バージョン

EmEditor Professional Version 14.7 以上で利用できます。
