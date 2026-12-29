# SetAnchorPoint メソッド (Selection オブジェクト)

選択範囲の開始位置を設定します。

### \[JavaScript\]

```javascript
document.selection.SetAnchorPoint( nFlags, xPos, yPos );
```

### \[VBScript\]

```vbscript
document.selection.SetAnchorPoint nFlags, xPos, yPos
```

## 引数

`nFlags`

次の値のいずれかを指定します。

|     |     |
| --- | --- |
| eePosView | 表示上の行、桁数で指定します。 |
| eePosLogical | 実際の改行コード位置 (最初の行の場合、文書の先頭) からの行、文字数で指定します。 |
| eePosLogicalA | eePosLogical と同じですが、全角文字を 2 と数えます。 |
| eePosCellLogical | CSV セル単位 (論理座標) |
| eePosCellView | CSV セル単位 (表示座標) |

`xPos`

選択範囲の開始位置の桁を 1 で始まる整数で指定します。

`yPos`

選択範囲の開始位置の行を 1 で始まる整数で指定します。

## 例

### \[JavaScript\]

次の例では、1 行目の先頭から 3 行目の先頭までを選択します。

```javascript
document.selection.SetActivePoint( eePosLogical, 1, 3 );
document.selection.SetAnchorPoint( eePosLogical, 1, 1 );
```

## バージョン

EmEditor Professional Version 4.03 以上で利用できます。
