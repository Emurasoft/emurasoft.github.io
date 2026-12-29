# Enabled 屬性 (LanguageServerProp 物件)

指定是否使用語言伺服器。與**啟用語言伺服器通訊協定**核取方塊相對應，該核取方塊在組態屬性對話方塊中的[**語言伺服器**頁面](../../dlg/properties/language_server/index)上。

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
cfg.LanguageServer.Enabled = true;
cfg.Save();
```

## 版本

支援 EmEditor Professional 版 23.0 或之後的版本。
