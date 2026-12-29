# SpellProp 对象

此对象包含配置属性的 [**拼写检查**页面](../../dlg/properties/spell/index)中的设置。要获取此对象，请使用 [`Config` 对象](../config/index)的 [`Spell`](../config/spell) 属性。更改设置后，请调用 [`Save` 方法](../config/save)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`CamelCase`](camelcase) | 与配置属性中 [**拼写检查** 页面](../../dlg/properties/spell/index) 上的 **支持驼峰式大小写** 复选框相对应。 |
| [`Comment`](comment) | 与配置属性中 [**拼写检查** 页面](../../dlg/properties/spell/index) 上的 **注释** 复选框相对应。 |
| [`DoubleQuotes`](doublequotes) | 与配置属性中 [**拼写检查** 页面](../../dlg/properties/spell/index) 上的 **双引号内的字符串** 复选框相对应。 |
| [`Enabled`](enabled) | 与配置属性中 [**拼写检查** 页面](../../dlg/properties/spell/index) 上的 **进行拼写检查** 复选框相对应。 |
| [`Highlight`](highlight) | 与配置属性中 [**拼写检查** 页面](../../dlg/properties/spell/index) 上的 **已高亮的文本** 复选框相对应。 |
| [`Hyperlink`](hyperlink) | 与配置属性中 [**拼写检查** 页面](../../dlg/properties/spell/index) 上的 **超链接** 复选框相对应。 |
| [`InTag`](intag) | 与配置属性中 [**拼写检查** 页面](../../dlg/properties/spell/index) 上的 **标签** 复选框相对应。 |
| [`Quote`](quote) | 与配置属性中 [**拼写检查** 页面](../../dlg/properties/spell/index) 上的 **引用行** 复选框相对应。 |
| [`Rest`](rest) | 与配置属性中 [**拼写检查** 页面](../../dlg/properties/spell/index) 上的 **未指定的文本** 复选框相对应。 |
| [`Script`](script) | 与配置属性中 [**拼写检查** 页面](../../dlg/properties/spell/index) 上的 **脚本** 复选框相对应。 |
| [`SingleQuotes`](singlequotes) | 与配置属性中 [**拼写检查** 页面](../../dlg/properties/spell/index) 上的 **单引号内的字符串** 复选框相对应。 |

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
