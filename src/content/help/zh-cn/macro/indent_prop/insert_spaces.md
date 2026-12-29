# InsertSpaces 属性 (IndentProp 对象)

指定是否在按 Tab 键时插入空格，而不是制表符。与 [**制表符/缩进** 对话框](../../dlg/properties/general/indent/index) 上的 **插入空格代替制表符** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.InsertSpaces;
object.InsertSpaces = b;
```

### \[VBScript\]

```vbscript
b = object.InsertSpaces
object.InsertSpaces = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Indent.InsertSpaces = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
