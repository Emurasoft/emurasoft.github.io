# ColorList 属性 (DisplayProp 对象)

为颜色列表检索 [DisplayList 集合](../display_list/index)。

### \[JavaScript\]

```javascript
list = object.ColorList;
```

### \[VBScript\]

```vbscript
Set list = object.ColorList
```

## 示例

### \[JavaScript\]

下面的示例将注释的文本颜色更改为绿色。

```javascript
cfg = document.Config;
cfg.Display.ColorList.Item( eeColorComment ).TextColor = 128 << 8;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
