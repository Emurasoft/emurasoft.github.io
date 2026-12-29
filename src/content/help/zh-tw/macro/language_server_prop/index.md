# LanguageServerProp 物件

此物件包含 **組態屬性** 中 [**語言伺服器**頁面](../../dlg/properties/language_server/index) 的設定。若要取得此物件，請使用 [`Config` 物件](../config/index)的 [`LanguageServer`](../config/language_server) 屬性。變更設定之後，請呼叫 [`Save` 方法](../config/save)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`Enabled`](enabled) | 指定是否使用語言伺服器。 |
| [`ShowCompletionList`](show_completion_list) | 指定是否在輸入時顯示語言伺服器的建議清單。 |
| [`ShowTooltip`](show_tooltip) | 指定是否在滑鼠指標停留在單字上時，顯示語言伺服器的工具提示。 |
| [`Type`](type) | 指定 EmEditor 使用的語言伺服器。 |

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
