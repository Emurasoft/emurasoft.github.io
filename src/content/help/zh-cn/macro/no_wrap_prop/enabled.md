# Enabled 属性 (NoWrapProp 对象)

指定是否始终不在行末断开 [`List`](list) 属性中的单词。与配置属性中 [**不换行** 页面](../../dlg/properties/no_wrap/index) 上的 **启用单词不断行** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.Enabled;
object.Enabled = b;
```

### \[VBScript\]

```vbscript
b = object.Enabled
object.Enabled = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.NoWrap.Enabled = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
