# 文書内の位置を指定する (チュートリアル)

位置は `POINT_PTR` で表します。`x` が桁、`y` が行で、どちらも 0 から始まります。[マクロ](../../macro/index)では 1 から始まります。 {{win}}

## 座標の種類

| 座標 | 定数 | 説明 |
| --- | --- | --- |
| 論理座標 | `POS_LOGICAL_W` | 文書内の行と文字の位置です。行の折り返しは関係ありません。文字列そのものを処理する場合に使用します。 |
| 表示座標 | `POS_VIEW` | 画面上の行と桁の位置です。折り返された行は、それぞれの部分を 1 行と数えます。タブは複数の桁になります。 |
| デバイス座標 | | ウィンドウ内のピクセルの位置です。 |

[`Editor_LogicalToView`](../macro/editor_logicaltoview)、[`Editor_ViewToLogical`](../macro/editor_viewtological)、[`Editor_ViewToDev`](../macro/editor_viewtodev)、[`Editor_DevToView`](../macro/editor_devtoview) の各関数は、座標を別の種類の座標に変換します。[`Editor_LogicalToSerial`](../macro/editor_logicaltoserial) は、文書の先頭からの文字数を返します。

`x` は UTF-16 の単位で数えます。絵文字と一部のまれな文字は 2 単位になるため、その間にカーソルを置かないでください。

## カーソルの位置を取得する

次の例では、カーソルの位置を表示します。プラグインでは、位置は 0 から始まるため、この例では 1 を加えています。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	WCHAR sz[80];
	swprintf_s( sz, L"Line %Id, Column %Id", pt.y + 1, pt.x + 1 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

## カーソルを移動する

次の例では、最後の行の先頭にカーソルを移動します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	pt.x = 0;
	pt.y = Editor_GetLines( hwndView, POS_LOGICAL_W ) - 1;
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );
}
```

## 選択範囲を取得する

次の例では、選択範囲の最初の行と最後の行を表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR ptStart, ptEnd;
	Editor_GetSelStart( hwndView, POS_LOGICAL_W, &ptStart );
	Editor_GetSelEnd( hwndView, POS_LOGICAL_W, &ptEnd );
	if( ptEnd.x == 0 && ptEnd.y > ptStart.y )  ptEnd.y--;   // 選択範囲は前の行の改行で終わっている
	WCHAR sz[80];
	swprintf_s( sz, L"The selection is from line %Id to line %Id.", ptStart.y + 1, ptEnd.y + 1 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

## 大きなファイル

大きなファイルでは、行や桁が 20 億を超えることがあります。行や位置には、`int` ではなく、`INT_PTR`、`UINT_PTR`、`POINT_PTR` の各型を使用してください。

## 関連項目

- [各行を処理する (チュートリアル)](lines)
- [Editor\_GetCaretPos](../macro/editor_getcaretpos)
- [POINT\_PTR](../structure/point_ptr)
- [選択範囲を処理する (チュートリアル)](selections)
- [プラグイン リファレンスの用語](../terms)
