# Item 属性 (CharacterRanges 集合)

为指定索引检索 [`CharacterRange` 对象](../character_range/index)。

### \[JavaScript\]

```javascript
item = list.Item( Index );
```

### \[VBScript\]

```vbscript
Set item = list.Item( Index )
```

## 参数

`Index`

将项目的索引指定为从零开始的整数。

## 示例

### \[JavaScript\]

下面的示例在输出栏中列出模糊匹配视为其他字符串的字符串。

```javascript
OutputBar.Visible = true;
ranges = editor.FuzzyOptions.CharacterRanges;
for( i = 0; i < ranges.Count; i++ ) {
	item = ranges.Item( i );
	if( !item.CharRange ) {
		OutputBar.writeln( item.Find + " = " + item.TreatAs );
	}
}
```

## 版本

支持 EmEditor Professional Version 22.0 或之后的版本。
