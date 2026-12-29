# IndentColumns 属性 (IndentProp 对象)

指定一级缩进的宽度，以字符数为单位。与 [**制表符/缩进** 对话框](../../dlg/properties/general/indent/index) 上的 **缩进间距** 文本框相对应。

### \[JavaScript\]

```javascript
n = object.IndentColumns;
object.IndentColumns = n;
```

### \[VBScript\]

```vbscript
n = object.IndentColumns
object.IndentColumns = n
```

## 备注

该值可以是 1 到 255。超出此范围的值会引发错误。

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Indent.IndentColumns = 4;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
