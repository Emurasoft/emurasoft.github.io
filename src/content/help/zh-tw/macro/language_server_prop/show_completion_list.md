# ShowCompletionList 屬性 (LanguageServerProp 物件)

指定是否在輸入時顯示語言伺服器的建議清單。與**顯示自動完成清單**核取方塊相對應，該核取方塊在組態屬性對話方塊中的[**語言伺服器**頁面](../../dlg/properties/language_server/index)上。

### \[JavaScript\]

```javascript
b = object.ShowCompletionList;
object.ShowCompletionList = b;
```

### \[VBScript\]
```vbscript
b = object.ShowCompletionList
object.ShowCompletionList = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.LanguageServer.ShowCompletionList = true;
cfg.Save();
```

## 版本

支援 EmEditor Professional 版 23.1 或之後的版本。
