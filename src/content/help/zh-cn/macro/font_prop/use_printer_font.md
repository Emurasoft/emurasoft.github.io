# UsePrinterFont 属性 (FontProp 对象)

指定是否在字体列表中包含默认打印机的字体。与自定义字体对话框中的 [**在下方的列表中包含默认的打印机字体** 复选框](../../dlg/properties/font/index) 相对应。

### \[JavaScript\]

```javascript
b = object.UsePrinterFont;
object.UsePrinterFont = b;
```

### \[VBScript\]

```vbscript
b = object.UsePrinterFont
object.UsePrinterFont = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Font.UsePrinterFont = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
