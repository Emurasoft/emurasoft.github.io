# SpellProp 对象

此对象包含配置属性的 [**拼写检查**页面](../../dlg/properties/spell/index)中的设置。要获取此对象，请使用 [`Config` 对象](../config/index)的 [`Spell`](../config/spell) 属性。更改设置后，请调用 [`Save` 方法](../config/save)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`CamelCase`](camelcase) | 指定是否将 "colorList" 之类名称的每个部分作为单词进行拼写检查。 |
| [`Comment`](comment) | 指定是否对注释进行拼写检查。 |
| [`DoubleQuotes`](doublequotes) | 指定是否对双引号内的字符串进行拼写检查。 |
| [`Enabled`](enabled) | 指定是否在输入时进行拼写检查。 |
| [`Highlight`](highlight) | 指定是否对高亮显示的单词进行拼写检查。 |
| [`Hyperlink`](hyperlink) | 指定是否对链接进行拼写检查。 |
| [`InTag`](intag) | 指定是否对标签内的文本进行拼写检查。 |
| [`Quote`](quote) | 指定是否对引用行进行拼写检查。 |
| [`Rest`](rest) | 指定是否对其他所有文本进行拼写检查。 |
| [`Script`](script) | 指定是否对脚本进行拼写检查。 |
| [`SingleQuotes`](singlequotes) | 指定是否对单引号内的字符串进行拼写检查。 |

## 示例

### \[JavaScript\]

下面的示例只对注释进行拼写检查。

```javascript
cfg = document.Config;
cfg.Spell.Enabled = true;
cfg.Spell.Comment = true;
cfg.Spell.Rest = false;
cfg.Save();
```

## 版本

支持 EmEditor 10.00 或之后的版本。

```{toctree}
:hidden:
:maxdepth: 1
camelcase
comment
doublequotes
enabled
highlight
hyperlink
intag
quote
rest
script
singlequotes
```
