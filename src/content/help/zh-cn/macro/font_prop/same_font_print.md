# SameFontPrint 属性 (FontProp 对象)

指定是否将屏幕上的字体也用于打印。与自定义字体对话框中的 [**将显示字体作为打印机字体** 复选框](../../dlg/properties/font/index) 相对应。

### \[JavaScript\]

```javascript
b = object.SameFontPrint;
object.SameFontPrint = b;
```

### \[VBScript\]

```vbscript
b = object.SameFontPrint
object.SameFontPrint = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Font.SameFontPrint = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
