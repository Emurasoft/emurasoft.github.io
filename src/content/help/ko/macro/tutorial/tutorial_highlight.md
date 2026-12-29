# 색과 강조 표시할 단어 변경 (튜토리얼)

색과 강조 표시할 단어는 [구성](../../dlg/properties/index)에 속하므로, 변경하면 그 구성을 사용하는 모든 문서에 적용됩니다. 아래의 매크로는 현재 문서의 구성을 변경합니다.

## 커서 위치의 단어를 강조 표시하려면

다음 매크로는 선택한 단어 또는 커서 위치의 단어를 강조 표시할 단어에 추가합니다.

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

두 번째 값은 색의 번호입니다. 0은 강조 표시 (1), 1은 강조 표시 (2)이며, 그다음도 마찬가지입니다. 다른 값은 [`Add` 메서드](../highlight_list/add)를 참조하십시오.

## 강조 표시할 단어를 제거하려면

```javascript
str = prompt( "단어:", "" );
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

## 목록에 있는 단어를 강조 표시하려면

다음 매크로는 현재 문서의 각 줄을 JavaScript 구성에서 강조 표시할 단어로 추가합니다.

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

## 색을 변경하려면

함수 `rgb`는 각각 0부터 255까지인 빨강, 녹색, 파랑으로 색의 값을 만듭니다.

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

다른 색은 `DisplayList` 컬렉션의 [`Item` 속성](../display_list/item)을 참조하십시오.

## 참조

- [설정 읽기 및 변경 (튜토리얼)](tutorial_settings)
- [지정한 단어를 강조 표시하려면](../../howto/customize/usage_hilite)
