# KanaURL 属性 (LinkProp 对象)

指定是否允许网址和电子邮件地址包含 ASCII 以外的半角字符，例如半角片假名。与配置属性中 [**链接** 页面](../../dlg/properties/link/index) 上的 **URI 以及电邮地址可以包括半角 Unicode 字符** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.KanaURL;
object.KanaURL = b;
```

### \[VBScript\]

```vbscript
b = object.KanaURL
object.KanaURL = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Link.KanaURL = false;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
