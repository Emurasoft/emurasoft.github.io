# Footer 属性 (PrintProp 对象)

指定每个打印页底部的文本。与配置属性中 [**打印** 页面](../../dlg/properties/print/index) 上的 **页脚** 文本框相对应。

### \[JavaScript\]

```javascript
s = object.Footer;
object.Footer = s;
```

### \[VBScript\]

```vbscript
s = object.Footer
object.Footer = s
```

## 备注

该字符串最多可以有 115 个字符。

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Print.Footer = "&cPage &p of &a";
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
