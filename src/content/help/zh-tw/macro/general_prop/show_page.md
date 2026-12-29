# ShowPage 屬性 (GeneralProp 物件)

指定是否顯示每個列印頁面的結尾和頁碼。與組態屬性中 [**一般** 頁面](../../dlg/properties/general/index) 上的 **顯示頁碼** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.ShowPage;
object.ShowPage = b;
```

### \[VBScript\]

```vbscript
b = object.ShowPage
object.ShowPage = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.General.ShowPage = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
