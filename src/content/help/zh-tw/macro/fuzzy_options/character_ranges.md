# CharacterRanges 屬性 (FuzzyOptions 物件)

檢索或設定 [`CharacterRanges` 集合](../character_ranges/index)。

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

## 備註

要設定的值必須是 [`CharacterRanges` 集合](../character_ranges/index)。否則，會出現錯誤。

此屬性會返回集合的複本。變更集合之後，請將集合重新指派給此屬性，並呼叫 [`Save` 方法](save)。

## 版本

支援 EmEditor Professional Version 22.0 或之後的版本。
