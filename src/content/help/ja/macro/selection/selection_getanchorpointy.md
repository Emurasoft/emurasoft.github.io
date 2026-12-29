# GetAnchorPointY メソッド (Selection オブジェクト)

選択範囲の開始位置の現在行を 1 で始まる整数で返します。

### \[JavaScript\]

```javascript
yPos = document.selection.GetAnchorPointY( nFlags );
```

### \[VBScript\]

```vbscript
yPos = document.selection.GetAnchorPointY( nFlags )
```

## 引数

`nFlags`

次の値のいずれかを指定します。

|     |     |
| --- | --- |
| eePosView | 表示上、何行目かを返します。 |
| eePosLogical | 実際の改行コード位置で区切って何行目かを返します。 |
| eePosCellLogical | CSV セル単位 (論理座標) |
| eePosCellView | CSV セル単位 (表示座標) |

## 例

### \[JavaScript\]

次の例では、選択した行の数を表示します。

```javascript
s = document.selection;
n = Math.abs( s.GetActivePointY( eePosLogical ) - s.GetAnchorPointY( eePosLogical ) ) + 1;
alert( n );
```

## バージョン

EmEditor Professional Version 4.03 以上で利用できます。
