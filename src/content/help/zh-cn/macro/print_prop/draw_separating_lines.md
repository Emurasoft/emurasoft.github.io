# DrawSeparatingLines 属性 (PrintProp 对象)

指定是否用线条将页眉和页脚与文本分隔开。与配置属性中 [**打印** 页面](../../dlg/properties/print/index) 上的 **绘制分隔线** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.DrawSeparatingLines;
object.DrawSeparatingLines = b;
```

### \[VBScript\]

```vbscript
b = object.DrawSeparatingLines
object.DrawSeparatingLines = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Print.DrawSeparatingLines = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
