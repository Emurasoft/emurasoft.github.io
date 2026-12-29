# LinkProp 物件

此物件包含 **組態屬性** 中 [**連結**頁面](../../dlg/properties/link/index) 的設定。若要取得此物件，請使用 [`Config` 物件](../config/index)的 [`Link`](../config/link) 屬性。變更設定之後，請呼叫 [`Save` 方法](../config/save)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`DBCharURL`](dbc_har_url) | 與組態屬性中 [**連結** 頁面](../../dlg/properties/link/index) 上的 **URI 和電子郵件地址可包含全形 Unicode 字元** 核取方塊相對應。 |
| [`DoubleClickOnly`](double_click_only) | 與組態屬性中 [**連結** 頁面](../../dlg/properties/link/index) 上的 **僅允許按兩下** 核取方塊相對應。 |
| [`KanaURL`](kana_url) | 與組態屬性中 [**連結** 頁面](../../dlg/properties/link/index) 上的 **URI 和電子郵件地址可包含半形 Unicode 字元** 核取方塊相對應。 |
| [`URLCharacters`](url_characters) | 與組態屬性中 [**連結** 頁面](../../dlg/properties/link/index) 上的 **識別這些字元** 文字方塊相對應。 |
| [`URLCharactersNotEnd`](url_characters_not_end) | 與組態屬性中 [**連結** 頁面](../../dlg/properties/link/index) 上的 **結尾處不允許的字元** 文字方塊相對應。 |

## 範例

### \[JavaScript\]

以下範例會設定為必須按兩下才能開啟連結。

```javascript
cfg = document.Config;
cfg.Link.DoubleClickOnly = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。

```{toctree}
:hidden:
:maxdepth: 1
dbc_har_url
double_click_only
kana_url
url_characters
url_characters_not_end
```
