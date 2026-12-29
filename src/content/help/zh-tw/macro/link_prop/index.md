# LinkProp 物件

此物件包含 **組態屬性** 中 [**連結**頁面](../../dlg/properties/link/index) 的設定。若要取得此物件，請使用 [`Config` 物件](../config/index)的 [`Link`](../config/link) 屬性。變更設定之後，請呼叫 [`Save` 方法](../config/save)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`DBCharURL`](dbc_har_url) | 指定網址和電子郵件地址是否能包含全形字元。 |
| [`DoubleClickOnly`](double_click_only) | 指定是否不讓按一下的動作開啟連結和其他主動字串。 |
| [`KanaURL`](kana_url) | 指定網址和電子郵件地址是否能包含 ASCII 以外的半形字元，例如半形片假名。 |
| [`URLCharacters`](url_characters) | 指定網址和電子郵件地址可以包含的字元。 |
| [`URLCharactersNotEnd`](url_characters_not_end) | 指定不能作為網址或電子郵件地址結尾的字元。 |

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
