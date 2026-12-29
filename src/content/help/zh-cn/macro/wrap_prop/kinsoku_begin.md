# KinsokuBegin 属性 (WrapProp 对象)

指定自动换行后不能出现在行首的字符。与配置属性中 [**换行** 页面](../../dlg/properties/wrap/index) 上的 **行首不允许的符号** 文本框相对应。

### \[JavaScript\]

```javascript
str = object.KinsokuBegin;
object.KinsokuBegin = str;
```

### \[VBScript\]

```vbscript
str = object.KinsokuBegin
object.KinsokuBegin = str
```

## 备注

该字符串最多可以有 127 个字符。

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Wrap.KinsokuBegin = "!?%)]},.:;";
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
