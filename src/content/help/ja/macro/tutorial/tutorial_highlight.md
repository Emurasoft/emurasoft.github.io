# 色と強調表示する単語を変更する (チュートリアル)

色と強調表示する単語は[構成](../../dlg/properties/index)に含まれているため、変更すると、その構成を使用するすべての文書に反映されます。以下のマクロは、現在の文書の構成を変更します。

## カーソル位置の単語を強調表示するには

次のマクロは、選択した単語、またはカーソル位置の単語を、強調表示する単語に追加します。

```javascript
if( document.selection.IsEmpty ) {
	document.selection.SelectWord();
}
str = document.selection.Text;
if( str != "" ) {
	cfg = document.Config;
	cfg.Highlight.Enabled = true;
	cfg.Highlight.List.Add( str, 0, true, false, false, true, false, false );
	cfg.Save();
}
```

2 番目の値は、色の番号です。0 は \[強調文字列(1)\]、1 は \[強調文字列(2)\] のようになります。ほかの値については、[`Add` メソッド](../highlight_list/add)を参照してください。

## 強調表示する単語を削除するには

```javascript
str = prompt( "単語:", "" );
if( str != "" ) {
	cfg = document.Config;
	list = cfg.Highlight.List;
	for( i = list.Count; i >= 1; i-- ) {
		if( list.Item( i ).Name == str ) {
			list.Remove( i );
		}
	}
	cfg.Save();
}
```

## 一覧の単語を強調表示するには

次のマクロは、現在の文書の各行を、JavaScript の構成の強調表示する単語に追加します。

```javascript
cfgs = editor.Configs;
for( i = 1; i <= cfgs.Count; i++ ) {
	if( cfgs.Item( i ).Name == "JavaScript" ) {
		cfg = cfgs.Item( i );
		for( y = 1; y <= document.GetLines(); y++ ) {
			if( document.GetLine( y ) != "" ) {
				cfg.Highlight.List.Add( document.GetLine( y ), 0, true, false, false, true, false, false );
			}
		}
		cfg.Save();
	}
}
```

## 色を変更するには

関数 `rgb` は、赤、緑、青の値から色の値を作成します。それぞれ 0 から 255 までの値を指定します。

```javascript
function rgb( r, g, b ) {
	return r | ( g << 8 ) | ( b << 16 );
}
cfg = document.Config;
item = cfg.Display.ColorList.Item( eeColorHighlight1 );
item.TextColor = rgb( 200, 0, 0 );
item.BackColor = rgb( 255, 255, 200 );
cfg.Save();
```

ほかの色については、`DisplayList` コレクションの [`Item` プロパティ](../display_list/item)を参照してください。

## 関連項目

- [設定を取得、変更する (チュートリアル)](tutorial_settings)
- [指定する単語を強調表示するには](../../howto/customize/usage_hilite)
