# ShowDBSpaces 属性 (MarkProp 对象)

指定是否为全角空格显示标记。与配置属性中 [**段落标记** 页面](../../dlg/properties/marks/index) 上的 **显示全角空格** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.ShowDBSpaces;
object.ShowDBSpaces = b;
```

### \[VBScript\]

```vbscript
b = object.ShowDBSpaces
object.ShowDBSpaces = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Mark.ShowDBSpaces = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
