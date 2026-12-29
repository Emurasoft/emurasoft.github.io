# KanaURL 屬性 (LinkProp 物件)

指定網址和電子郵件地址是否能包含 ASCII 以外的半形字元，例如半形片假名。與組態屬性中 [**連結** 頁面](../../dlg/properties/link/index) 上的 **URI 和電子郵件地址可包含半形 Unicode 字元** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.KanaURL;
object.KanaURL = b;
```

### \[VBScript\]

```vbscript
b = object.KanaURL
object.KanaURL = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Link.KanaURL = false;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
