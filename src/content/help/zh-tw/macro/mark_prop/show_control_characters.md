# ShowControlCharacters 屬性 (MarkProp 物件)

指定是否顯示控制字元。與組態屬性中 [**段落標記** 頁面](../../dlg/properties/marks/index) 上的 **顯示控制字元** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.ShowControlCharacters;
object.ShowControlCharacters = b;
```

### \[VBScript\]

```vbscript
b = object.ShowControlCharacters
object.ShowControlCharacters = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Mark.ShowControlCharacters = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
