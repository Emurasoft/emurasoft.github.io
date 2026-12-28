# FuzzyOptions 对象

此对象包含模糊匹配的选项。要获取此对象，请使用 [`editor.FuzzyOptions`](../editor/fuzzy_options)。更改选项后，请调用 [`Save` 方法](save)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`CharacterRanges`](character_ranges) | 检索或设置 [`CharacterRanges` 集合](../character_ranges/index)。 |
| [`Flags`](flags) | 设置或检索标志。 |
| [`MaxEditDistance`](max_edit_distance) | 检索或设置最大编辑距离。 |
| [`Percent`](percent) | 设置或检索相似度的百分比值。 |

## 方法

| 方法 | 说明 |
| --- | --- |
| [`Load`](load) | 从应用数据文件夹加载模糊选项。 |
| [`Reset`](reset) | 将模糊选项重置为默认值。 |
| [`Save`](save) | 将模糊选项保存到应用数据文件夹。 |

## 示例

### \[JavaScript\]

下面的示例显示 EmEditor 使用的模糊匹配选项。

```javascript
fz = editor.FuzzyOptions;
alert( fz.MaxEditDistance + ", " + fz.Percent + "%" );
```

## 版本

支持 EmEditor Professional Version 22.0 或之后的版本。

```{toctree}
:hidden:
:maxdepth: 1
character_ranges
flags
load
max_edit_distance
percent
reset
save
```
