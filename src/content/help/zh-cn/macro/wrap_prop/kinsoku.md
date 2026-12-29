# Kinsoku 属性 (WrapProp 对象)

指定是否避免 [`KinsokuBegin`](kinsoku_begin) 属性的字符出现在行首，以及 [`KinsokuEnd`](kinsoku_end) 属性的字符出现在行末。与配置属性中 [**换行** 页面](../../dlg/properties/wrap/index) 上的 **换行时遵守以下符号限制** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.Kinsoku;
object.Kinsoku = b;
```

### \[VBScript\]

```vbscript
b = object.Kinsoku
object.Kinsoku = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Wrap.Kinsoku = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
