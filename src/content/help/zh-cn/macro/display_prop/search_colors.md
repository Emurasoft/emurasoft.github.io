# SearchColors 属性 (DisplayProp 对象)

与配置属性中的 [**显示** 页面](../../dlg/properties/display/index) 上的 **搜索颜色** 文本框相对应。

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

## 版本

支持 EmEditor 7.00 或之后的版本。
