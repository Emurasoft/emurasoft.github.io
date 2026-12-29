# Print 屬性 (Config 物件)

檢索 [PrintProp 物件](../print_prop/index)。

### \[JavaScript\]

```javascript
obj = object.Print;
```

### \[VBScript\]

```vbscript
Set obj = object.Print
```

## 範例

### \[JavaScript\]

以下範例會列印行號。

```javascript
cfg = document.Config;
cfg.Print.ShowLineNumbers = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
