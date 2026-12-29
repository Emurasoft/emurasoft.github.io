# ShowIndentGuides 属性 (MarkProp 对象)

指定是否用垂直线显示缩进。与配置属性中 [**段落标记** 页面](../../dlg/properties/marks/index) 上的 **显示缩进线** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.ShowIndentGuides;
object.ShowIndentGuides = b;
```

### \[VBScript\]

```vbscript
b = object.ShowIndentGuides
object.ShowIndentGuides = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Mark.ShowIndentGuides = true;
cfg.Save();
```

## 版本

支持 EmEditor 8.00 或之后的版本。
