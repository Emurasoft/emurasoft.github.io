# SearchColors 属性 (DisplayProp 对象)

指定用不同颜色高亮显示最近搜索过的多少个字符串。与配置属性中的 [**显示** 页面](../../dlg/properties/display/index) 上的 **搜索高亮** 文本框相对应。

### \[JavaScript\]

```javascript
n = object.SearchColors;
object.SearchColors = n;
```

### \[VBScript\]

```vbscript
n = object.SearchColors
object.SearchColors = n
```

## 备注

该值可以是 0 到 30。超出此范围的值会引发错误。设置此属性也会更改 [SearchList](search_list) 集合中的项目数。

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Display.SearchColors = 8;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
