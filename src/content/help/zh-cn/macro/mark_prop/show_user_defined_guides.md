# ShowUserDefinedGuides 属性 (MarkProp 对象)

指定是否显示你自定义的垂直参考线。与配置属性中 [**段落标记** 页面](../../dlg/properties/marks/index) 上的 **显示用户自定义参考线** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.ShowUserDefinedGuides;
object.ShowUserDefinedGuides = b;
```

### \[VBScript\]

```vbscript
b = object.ShowUserDefinedGuides
object.ShowUserDefinedGuides = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Mark.ShowUserDefinedGuides = true;
cfg.Save();
```

## 版本

支持 EmEditor 14.2.0 或之后的版本。
