# ShowReturns 屬性 (MarkProp 物件)

指定是否以標記顯示換行字元。與組態屬性中 [**段落標記** 頁面](../../dlg/properties/marks/index) 上的 **顯示換行字元** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.ShowReturns;
object.ShowReturns = b;
```

### \[VBScript\]

```vbscript
b = object.ShowReturns
object.ShowReturns = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Mark.ShowReturns = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
