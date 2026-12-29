# NoWrapProp 物件

此物件包含 **組態屬性** 中 [**不換行**頁面](../../dlg/properties/no_wrap/index) 的設定。若要取得此物件，請使用 [`Config` 物件](../config/index)的 [`NoWrap`](../config/no_wrap) 屬性。變更設定之後，請呼叫 [`Save` 方法](../config/save)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`Enabled`](enabled) | 與組態屬性中 [**不換行** 頁面](../../dlg/properties/no_wrap/index) 上的 **啟用不自動換行單字** 核取方塊相對應。 |
| [`List`](list) | 檢索 [NoWrapList 集合](../no_wrap_list/index)。 |

## 範例

### \[JavaScript\]

以下範例會新增不在行尾拆開的單字。

```javascript
cfg = document.Config;
cfg.NoWrap.Enabled = true;
cfg.NoWrap.List.Add( "New York", true );
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。

```{toctree}
:hidden:
:maxdepth: 1
enabled
list
```
