# Header 属性 (PrintProp 对象)

指定每个打印页顶部的文本。与配置属性中 [**打印** 页面](../../dlg/properties/print/index) 上的 **页眉** 文本框相对应。

### \[JavaScript\]

```javascript
s = object.Header;
object.Header = s;
```

### \[VBScript\]

```vbscript
s = object.Header
object.Header = s
```

## 备注

该字符串最多可以有 115 个字符。

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Print.Header = "&n&r&d";
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
