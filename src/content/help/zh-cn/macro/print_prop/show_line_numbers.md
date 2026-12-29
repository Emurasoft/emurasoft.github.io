# ShowLineNumbers 属性 (PrintProp 对象)

指定是否打印行号。与配置属性中 [**打印** 页面](../../dlg/properties/print/index) 上的 **打印行号** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.ShowLineNumbers;
object.ShowLineNumbers = b;
```

### \[VBScript\]

```vbscript
b = object.ShowLineNumbers
object.ShowLineNumbers = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Print.ShowLineNumbers = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
