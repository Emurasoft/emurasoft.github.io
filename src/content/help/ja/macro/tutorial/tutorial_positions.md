# 行、桁、位置を指定する (チュートリアル)

多くのメソッドでは、行番号 (`y`) と桁番号 (`x`) を使用します。これらの番号のほとんどは 1 から始まるため、文書の先頭は 1 行目、1 桁目です。

次のマクロは、カーソルの位置を取得し、文書の先頭に 1 行を挿入してから、元の文字列の位置に戻ります。

```javascript
x = document.selection.GetActivePointX( eePosLogical );
y = document.selection.GetActivePointY( eePosLogical );
document.selection.StartOfDocument();
document.write( "// Title\r\n" );
document.selection.SetActivePoint( eePosLogical, x, y + 1 );
```

## 位置の種類

最初のパラメーターは、番号の意味を指定します。

| 値 | 行 | 桁または列 |
| --- | --- | --- |
| `eePosLogical` | ファイルの行番号 | 行の先頭からの文字数 |
| `eePosView` | 画面上の行番号 | 画面上の桁 |
| `eePosCellLogical` | ファイルの行番号 | CSV 文書の列番号 |
| `eePosCellView` | 画面上の行番号 | CSV 文書の列番号 |

- ほとんどのマクロでは、`eePosLogical` を使用します。`GetLine` も同じ行番号を使用します。
- 長い行が折り返されている場合や、フィルターによって一部の行が隠れている場合、`eePosView` の番号はファイルの番号と異なります。画面上では、タブや全角文字は 2 桁以上になります。
- 一方の番号をもう一方に変換するには、[`LogicalToView`](../document/logicaltoview) メソッドと [`ViewToLogical`](../document/viewtological) メソッドを使用します。

`x` が行の長さより大きい場合、`SetActivePoint` はカーソルを行末に移動します。行が存在しない場合、カーソルは移動しません。

## 文字列内の位置

JavaScript では文字列の最初の文字は 0 ですが、行の最初の桁は 1 です。`indexOf` の結果を桁番号として使用する場合は、1 を加えます。

```javascript
y = document.selection.GetActivePointY( eePosLogical );
n = document.GetLine( y ).indexOf( "TODO" );
if( n != -1 ) {
	document.selection.SetActivePoint( eePosLogical, n + 1, y );
	document.selection.SetActivePoint( eePosLogical, n + 5, y, true );
}
```

絵文字と一部の特殊な漢字は、JavaScript の文字列でも `eePosLogical` でも、2 文字分として数えられます。

## 0 から始まる番号

次の番号は 0 から始まります。

- [`Matches`](../matches/item) と [`CharacterRanges`](../character_ranges/item) のインデックス
- `Match` オブジェクトの [`FirstIndex`](../match/first_index)
- `Document` オブジェクトの [`NarrowingTop`](../document/narrowing_top)

`editor.Documents` や `document.filters` など、ほかのコレクションのインデックスは 1 から始まります。
