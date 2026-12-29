# PasteAnsi 属性 (GeneralProp 对象)

指定是否始终以系统默认编码（而不是 Unicode）粘贴文本。与配置属性中 [**常规** 页面](../../dlg/properties/general/index) 上的 **总是粘贴为系统默认编码** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.PasteAnsi;
object.PasteAnsi = b;
```

### \[VBScript\]

```vbscript
b = object.PasteAnsi
object.PasteAnsi = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.General.PasteAnsi = false;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
