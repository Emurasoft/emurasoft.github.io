# GetLines メソッド (Document オブジェクト)

文書全体の行数を取得します。

### \[JavaScript\]

```javascript
nLines = document.GetLines( [ nFlags ] );
```

### \[VBScript\]

```vbscript
nLines = document.GetLines( [ nFlags ] )
```

## パラメーター

`nFlags`

省略可能。次の値を指定することができます。何も値が指定されていない場合は、論理座標が指定されることになります。

|     |     |
| --- | --- |
| eeGetLineView | 表示座標を指定します。 |

## 例

### \[JavaScript\]

次の例では、文書の行数と、長い行が折り返されている場合の画面上の行数を表示します。

```javascript
alert( document.GetLines() + ", " + document.GetLines( eeGetLineView ) );
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
