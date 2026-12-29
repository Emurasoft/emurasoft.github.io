# FontItem 对象

此对象是一个字体类别（例如日语）的字体。要获取此对象，请使用 [`FontList` 集合](../font_list/index)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`Bold`](bold) | 指定字体是否为粗体。 |
| [`Italic`](italic) | 指定字体是否为斜体。 |
| [`Name`](name) | 指定字体的名称，例如 "Consolas"。 |
| [`Script`](script) | 指定字体的字符集。 |
| [`Size`](size) | 用点数指定字体的大小。可以使用半点，例如 10.5。 |

## 示例

### \[JavaScript\]

下面的示例显示当前配置的标准字体的名称和大小。

```javascript
ft = document.Config.Font.DisplayList.Item( eeFontNormal );
alert( ft.Name + ", " + ft.Size );
```

## 版本

支持 EmEditor 7.00 或之后的版本。

```{toctree}
:hidden:
:maxdepth: 1
bold
italic
name
script
size
```
