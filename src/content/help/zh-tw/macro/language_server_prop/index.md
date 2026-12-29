# LanguageServerProp 物件

此物件包含 **組態屬性** 中 [**語言伺服器**頁面](../../dlg/properties/language_server/index) 的設定。若要取得此物件，請使用 [`Config` 物件](../config/index)的 [`LanguageServer`](../config/language_server) 屬性。變更設定之後，請呼叫 [`Save` 方法](../config/save)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`Enabled`](enabled) | 與**啟用語言伺服器通訊協定**核取方塊相對應，該核取方塊在組態屬性對話方塊中的[**語言伺服器**頁面](../../dlg/properties/language_server/index)上。 |
| [`ShowCompletionList`](show_completion_list) | 與**顯示自動完成清單**核取方塊相對應，該核取方塊在組態屬性對話方塊中的[**語言伺服器**頁面](../../dlg/properties/language_server/index)上。 |
| [`ShowTooltip`](show_tooltip) | 與**顯示停留工具提示**核取方塊相對應，該核取方塊在組態屬性對話方塊中的[**語言伺服器**頁面](../../dlg/properties/language_server/index)上。 |
| [`Type`](type) | 與**文件類型**下拉清單方塊相對應，該清單方塊在組態屬性對話方塊中的[**語言伺服器**頁面](../../dlg/properties/language_server/index)上。 |

## 範例

### \[JavaScript\]

以下範例會關閉語言伺服器。

```javascript
cfg = document.Config;
cfg.LanguageServer.Enabled = false;
cfg.Save();
```

## 版本

支援 EmEditor Professional 版 23.0 或之後的版本。

```{toctree}
:hidden:
:maxdepth: 1
enabled
show_tooltip
show_completion_list
type
```
