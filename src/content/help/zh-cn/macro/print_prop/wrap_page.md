# WrapPage 属性 (PrintProp 对象)

指定是否在打印时按纸张宽度换行。与配置属性中 [**打印** 页面](../../dlg/properties/print/index) 上的 **打印时按页面换行** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.WrapPage;
object.WrapPage = b;
```

### \[VBScript\]

```vbscript
b = object.WrapPage
object.WrapPage = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Print.WrapPage = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
