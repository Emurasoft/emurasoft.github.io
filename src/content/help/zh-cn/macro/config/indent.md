# Indent 属性 (Config 对象)

检索 [IndentProp 对象](../indent_prop/index)。

### \[JavaScript\]

```javascript
obj = object.Indent;
```

### \[VBScript\]

```vbscript
Set obj = object.Indent
```

## 示例

### \[JavaScript\]

下面的示例使用四个空格代替制表符。

```javascript
cfg = document.Config;
cfg.Indent.TabColumns = 4;
cfg.Indent.IndentColumns = 4;
cfg.Indent.InsertSpaces = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
