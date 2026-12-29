# Highlight 屬性 (Config 物件)

檢索 [HighlightProp 物件](../highlight_prop/index)。

### \[JavaScript\]

```javascript
obj = object.Highlight;
```

### \[VBScript\]

```vbscript
Set obj = object.Highlight
```

## 範例

### \[JavaScript\]

以下範例會新增要醒目提示的單字。

```javascript
cfg = document.Config;
cfg.Highlight.Enabled = true;
cfg.Highlight.List.Add( "TODO", 0, true, false, false, true, false, false );
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
