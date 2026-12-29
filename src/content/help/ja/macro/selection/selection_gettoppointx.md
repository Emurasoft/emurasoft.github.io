# GetTopPointX メソッド (Selection オブジェクト)

選択範囲の最初の現在桁を 1 で始まる整数で返します。

### \[JavaScript\]

```javascript
xPos = document.selection.GetTopPointX( nFlags [, iSel ] );
```

### \[VBScript\]

```vbscript
xPos = document.selection.GetTopPointX( nFlags [, iSel ] )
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

`iSel`

省略可能。複数選択の場合、1 から始まる選択のインデックスを指定します。0 を指定するか省略すると、通常の選択を指定します。1 以上を指定した場合、 `nFlags` には eePosLogical を指定する必要があります。

## 例

### \[JavaScript\]

次の例では、選択した文字列を「[」と「]」で囲みます。最初の文字を挿入すると行の残りの部分が移動するため、終わりの文字を先に挿入します。

```javascript
s = document.selection;
x1 = s.GetTopPointX( eePosLogical );
y1 = s.GetTopPointY( eePosLogical );
x2 = s.GetBottomPointX( eePosLogical );
y2 = s.GetBottomPointY( eePosLogical );
s.SetActivePoint( eePosLogical, x2, y2 );
document.write( "]" );
s.SetActivePoint( eePosLogical, x1, y1 );
document.write( "[" );
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
