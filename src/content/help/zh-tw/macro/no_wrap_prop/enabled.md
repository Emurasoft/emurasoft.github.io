# Enabled 屬性 (NoWrapProp 物件)

指定是否讓 [`List`](list) 屬性中的單字一律不在行尾拆開。與組態屬性中 [**不換行** 選項卡](../../dlg/properties/no_wrap/index) 上的 **啟用不自動換行單字** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.Enabled;
object.Enabled = b;
```

### \[VBScript\]

```vbscript
b = object.Enabled
object.Enabled = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.NoWrap.Enabled = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
