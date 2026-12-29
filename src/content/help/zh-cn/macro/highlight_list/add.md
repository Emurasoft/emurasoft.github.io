# Add 方法 (HighlightList 集合)

添加要高亮显示的单词。

### \[JavaScript\]

```javascript
list.Add( sName, nColor, bWord, bRightSide, bRightAll, bCase, bInsideTag, bRegExp );
```

### \[VBScript\]

```vbscript
list.Add sName, nColor, bWord, bRightSide, bRightAll, bCase, bInsideTag, bRegExp
```

## 参数

`sName`

指定要添加的项目的名称。

`nColor`

指定被高亮的字符串的颜色。有关值，请参阅 [Color 属性](../highlight_item/color)。

`bWord`

与配置属性中 [**高亮（1）** 页面](../../dlg/properties/highlight1/index) 上的 **匹配整个单词** 复选框相对应。

`bRightSide`

与配置属性中 [**高亮（1）** 页面](../../dlg/properties/highlight1/index) 上的 **高亮单词及其右侧文本** 复选框相对应。

`bRightAll`

与配置属性中 [**高亮（1）** 页面](../../dlg/properties/highlight1/index) 上的 **高亮单词及其右侧区域** 复选框相对应。

`bCase`

与配置属性中 [**高亮（1）** 页面](../../dlg/properties/highlight1/index) 上的 **匹配大小写** 复选框相对应。

`bInsideTag`

与配置属性中 [**高亮（1）** 页面](../../dlg/properties/highlight1/index) 上的 **仅在标签内** 复选框相对应。

`bRegExp`

与配置属性中 [**高亮（1）** 页面](../../dlg/properties/highlight1/index) 上的 **正则表达式** 复选框相对应。

## 示例

### \[JavaScript\]

下面的示例高亮显示从 "ERROR" 到行末的文本。

```javascript
cfg = document.Config;
cfg.Highlight.Enabled = true;
cfg.Highlight.List.Add( "ERROR", 1, true, false, true, true, false, false );
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
