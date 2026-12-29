# 更改颜色和高亮显示的单词 (教程)

颜色和高亮显示的单词属于[配置](../../dlg/properties/index)，因此更改会应用于使用该配置的所有文档。下面的宏更改当前文档的配置。

## 高亮显示光标处的单词

下面的宏将所选单词或光标处的单词添加到高亮显示的单词中：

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

第二个参数是颜色的编号：0 是高亮 (1)，1 是高亮 (2)，依此类推。有关其他参数，请参阅 [`Add` 方法](../highlight_list/add)。

## 删除高亮显示的单词

```javascript
str = prompt( "单词：", "" );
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

## 高亮显示列表中的单词

下面的宏将当前文档的每一行作为一个单词，在 JavaScript 配置中高亮显示：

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

## 更改颜色

函数 `rgb` 用红色、绿色和蓝色的值（各为 0 到 255）生成颜色值：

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

有关其他颜色，请参阅 `DisplayList` 集合的 [`Item` 属性](../display_list/item)。

## 另请参阅

- [读取和更改设置 (教程)](tutorial_settings)
- [高亮指定的单词](../../howto/customize/usage_hilite)
