# Mark 屬性 (Config 物件)

檢索 [MarkProp 物件](../mark_prop/index)。

### \[JavaScript\]

```javascript
obj = object.Mark;
```

### \[VBScript\]

```vbscript
Set obj = object.Mark
```

## 範例

### \[JavaScript\]

以下範例會顯示空格和 Tab。

```javascript
cfg = document.Config;
cfg.Mark.ShowSpaces = true;
cfg.Mark.ShowTabs = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
