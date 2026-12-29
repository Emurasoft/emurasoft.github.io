# Indent 屬性 (Config 物件)

檢索 [IndentProp 物件](../indent_prop/index)。

### \[JavaScript\]

```javascript
obj = object.Indent;
```

### \[VBScript\]

```vbscript
Set obj = object.Indent
```

## 範例

### \[JavaScript\]

以下範例會使用四個空格來代替 Tab。

```javascript
cfg = document.Config;
cfg.Indent.TabColumns = 4;
cfg.Indent.IndentColumns = 4;
cfg.Indent.InsertSpaces = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
