# Enabled 属性 (CharacterRange 对象)

指定模糊匹配是否使用此项目。

### \[JavaScript\]

```javascript
b = item.Enabled;
item.Enabled = b;
```

### \[VBScript\]

```vbscript
b = item.Enabled
item.Enabled = b
```

## 示例

### \[JavaScript\]

下面的示例关闭模糊匹配选项中的最后一个项目，但将其保留在列表中。

```javascript
fz = editor.FuzzyOptions;
ranges = fz.CharacterRanges;
if( ranges.Count > 0 ) {
	ranges.Item( ranges.Count - 1 ).Enabled = false;
	fz.CharacterRanges = ranges;
	fz.Save();
}
```

## 版本

支持 EmEditor Professional Version 22.0 或之后的版本。
