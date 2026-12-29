# 名前、アイコン、メニューの文字列を設定する (チュートリアル)

クラスの `enum` の定数は、プラグインをどのように表示するかを EmEditor に知らせます。すべての定数については、[CETLFrame 内部で必要なメンバー変数](../member_variables/index)を参照してください。 {{win}}

## 文字列

表示する文字列は、リソース ファイルに書きます。すべてに同じ文字列を使用することも、場所ごとに別の文字列を使用することもできます。

| 定数 | 文字列が表示される場所 |
| --- | --- |
| `_IDS_NAME` | \[プラグインの設定\] ダイアログ ボックスの一覧 |
| `_IDS_MENU` | \[プラグイン\] メニュー |
| `_IDS_STATUS` | ステータス バーと、ツール バー ボタンのツール チップ |
| `_IDS_VER` | \[プラグインの設定\] ダイアログ ボックスのバージョン |

`_IDS_STATUS` の文字列は、`\n` で 2 つの部分に分けることができます。最初の部分はステータス バーに、2 番目の部分はツール チップに表示されます。

```
STRINGTABLE
BEGIN
	IDS_NAME     "Word Marker"
	IDS_MENU     "&Mark Words"
	IDS_STATUS   "Marks the words of a list in the text.\nMark Words"
	IDS_VERSION  "1.2"
END
```

メニューの文字列に `&` を書くと、次の文字に下線が付きます。ユーザーは、この文字のキーを押してコマンドを選択できます。

## アイコン

`_IDB_` で始まる定数は、ツール バーの画像です。16 x 16 ピクセルと 24 x 24 ピクセルの画像があり、それぞれに通常、強調表示、無効の状態の画像があります。[最初のプラグインを作成する (チュートリアル)](first_plugin)のように、すべてに同じ画像を使用することもできます。`_MASK_TRUE_COLOR` の色は透明になります。

画像が表示されない場合は、ペイントで 24 ビット ビットマップとして保存し直してください。

## チェック マーク

バーを表示するプラグインなど、オンとオフを切り替えるプラグインでは、その状態を表示できます。`QueryStatus` で `*pbChecked` を設定します。`QueryStatus` が FALSE を返すと、プラグインは灰色で表示されます。

```cpp
BOOL CMyFrame::QueryStatus( HWND hwndView, LPBOOL pbChecked )
{
	*pbChecked = FALSE;
	return Editor_GetSelTypeEx( hwndView, 0 ) != SEL_TYPE_NONE;   // 文字列を選択している場合だけ有効
}
```

EmEditor はこの関数を頻繁に呼び出すため、短時間で終わる必要があります。EmEditor にわからない理由で状態が変わった場合は、[`Editor_UpdateToolbar`](../macro/editor_updatetoolbar) を呼び出してください。

## 関連項目

- [複数の言語に対応する (チュートリアル)](localized)
- [エクスポートする関数](../exports/index)
