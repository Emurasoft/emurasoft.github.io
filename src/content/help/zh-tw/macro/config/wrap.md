# Wrap 屬性 (Config 物件)

檢索 [WrapProp 物件](../wrap_prop/index)。

### \[JavaScript\]

```javascript
obj = object.Wrap;
```

### \[VBScript\]

```vbscript
Set obj = object.Wrap
```

## 範例

### \[JavaScript\]

以下範例會設定為不在行尾拆開單字。

```javascript
cfg = document.Config;
cfg.Wrap.WordWrap = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
