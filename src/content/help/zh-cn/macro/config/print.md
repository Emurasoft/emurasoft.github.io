# Print 属性 (Config 对象)

检索 [PrintProp 对象](../print_prop/index)。

### \[JavaScript\]

```javascript
obj = object.Print;
```

### \[VBScript\]

```vbscript
Set obj = object.Print
```

## 示例

### \[JavaScript\]

下面的示例打印行号。

```javascript
cfg = document.Config;
cfg.Print.ShowLineNumbers = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
