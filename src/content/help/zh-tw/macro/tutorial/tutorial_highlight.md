# 變更顏色和醒目提示的單字 (教學)

顏色和醒目提示的單字屬於[組態](../../dlg/properties/index)，因此變更會套用到使用該組態的所有文件。下列巨集會變更目前文件的組態。

## 醒目提示游標處的單字

此巨集會將選取的單字或游標處的單字新增到醒目提示的單字：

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

第二個參數是顏色的編號：0 是「醒目提示 (1)」，1 是「醒目提示 (2)」，依此類推。如需其他參數，請參閱 [`Add` 方法](../highlight_list/add)。

## 移除醒目提示的單字

```javascript
str = prompt( "單字：", "" );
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

## 醒目提示清單中的單字

此巨集會將目前文件的每一行當作一個單字，在 JavaScript 組態中醒目提示：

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

## 變更顏色

`rgb` 函式會以紅色、綠色和藍色計算出顏色的值，每種顏色的範圍是 0 到 255：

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

如需其他顏色，請參閱 `DisplayList` 集合的 [`Item` 屬性](../display_list/item)。

## 另請參閱

- [讀取和變更設定 (教學)](tutorial_settings)
- [醒目提示指定的單字](../../howto/customize/usage_hilite)
