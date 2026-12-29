# GetAnchorPointX メソッド (Selection オブジェクト)

選択範囲の開始位置の現在桁を 1 で始まる整数で返します。

### \[JavaScript\]

```javascript
xPos = document.selection.GetAnchorPointX( nFlags );
```

### \[VBScript\]

```vbscript
xPos = document.selection.GetAnchorPointX( nFlags )
```

## 引数

`nFlags`

次の値のいずれかを指定します。

|     |     |
| --- | --- |
| eePosView | 表示上の桁数を返します。 |
| eePosLogical | 実際の改行コード位置 (最初の行の場合、文書の先頭) からの文字数を返します。 |
| eePosLogicalA | eePosLogical と同じですが、全角文字を 2 と数えます。 |
| eePosCell | CSV セル単位 |

## 例

### \[JavaScript\]

次の例では、選択範囲の始まりと終わりの位置を表示します。アンカー ポイントは、選択を開始した位置です。

```javascript
s = document.selection;
alert( "From " + s.GetAnchorPointX( eePosLogical ) + " to " + s.GetActivePointX( eePosLogical ) );
```

## バージョン

EmEditor Professional Version 4.03 以上で利用できます。
