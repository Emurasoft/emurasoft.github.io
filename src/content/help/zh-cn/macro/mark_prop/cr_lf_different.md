# CrLfDifferent 属性 (MarkProp 对象)

指定是否为 CR 和 LF 显示不同的标记。与配置属性中 [**段落标记** 页面](../../dlg/properties/marks/index) 上的 **用不同的标记显示 CR 和 LF** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.CrLfDifferent;
object.CrLfDifferent = b;
```

### \[VBScript\]

```vbscript
b = object.CrLfDifferent
object.CrLfDifferent = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Mark.CrLfDifferent = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
