# CharacterRanges 属性 (FuzzyOptions 对象)

检索或设置 [`CharacterRanges` 集合](../character_ranges/index)。

### \[JavaScript\]

```javascript
ranges = obj.CharacterRanges;
obj.CharacterRanges = ranges;
```

### \[VBScript\]

```vbscript
Set ranges = obj.CharacterRanges
obj.CharacterRanges = ranges
```

## 备注

要设置的值必须是 [`CharacterRanges` 集合](../character_ranges/index)。否则会出现错误。

此属性返回集合的副本。更改集合后，请将其重新分配给此属性，然后调用 [`Save` 方法](save)。

## 版本

支持 EmEditor Professional Version 22.0 或之后的版本。
