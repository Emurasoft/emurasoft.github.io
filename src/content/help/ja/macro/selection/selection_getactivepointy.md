# GetActivePointY メソッド (Selection オブジェクト)

カーソル位置の現在行を 1 で始まる整数で返します。

### \[JavaScript\]

```javascript
yPos = document.selection.GetActivePointY( nFlags [, iSel ] );
```

### \[VBScript\]

```vbscript
yPos = document.selection.GetActivePointY( nFlags [, iSel ] )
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

`iSel`

省略可能。複数選択の場合、1 から始まる選択のインデックスを指定します。0 を指定するか省略すると、通常の選択を指定します。1 以上を指定した場合、 `nFlags` には eePosLogical を指定する必要があります。

## 例

### \[JavaScript\]

次の例では、カーソルの行番号と桁番号を表示します。

```javascript
y = document.selection.GetActivePointY( eePosLogical );
x = document.selection.GetActivePointX( eePosLogical );
alert( y + ", " + x );
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
