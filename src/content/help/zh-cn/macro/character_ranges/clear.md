# Clear 方法 (CharacterRanges 集合)

删除集合中的所有项目。

### \[JavaScript\]

```javascript
list.Clear();
```

### \[VBScript\]

```vbscript
list.Clear
```

## 示例

### \[JavaScript\]

下面的示例删除所有项目，然后只添加一个项目。

```javascript
fz = editor.FuzzyOptions;
ranges = fz.CharacterRanges;
ranges.Clear();
ranges.AddString( "&", "and" );
fz.CharacterRanges = ranges;
fz.Save();
```

## 版本

支持 EmEditor Professional Version 22.0 或之后的版本。
