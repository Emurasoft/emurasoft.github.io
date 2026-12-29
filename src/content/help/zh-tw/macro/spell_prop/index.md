# SpellProp 物件

此物件包含 **組態屬性** 中 [**拼字檢查**頁面](../../dlg/properties/spell/index) 的設定。若要取得此物件，請使用 [`Config` 物件](../config/index)的 [`Spell`](../config/spell) 屬性。變更設定之後，請呼叫 [`Save` 方法](../config/save)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`CamelCase`](camelcase) | 與組態屬性中 [**拼字檢查** 頁面](../../dlg/properties/spell/index) 上的 **支援駝峰式命名法** 核取方塊相對應。 |
| [`Comment`](comment) | 與組態屬性中 [**拼字檢查** 頁面](../../dlg/properties/spell/index) 上的 **註解** 核取方塊相對應。 |
| [`DoubleQuotes`](doublequotes) | 與組態屬性中 [**拼字檢查** 頁面](../../dlg/properties/spell/index) 上的 **雙引號中的字串** 核取方塊相對應。 |
| [`Enabled`](enabled) | 與組態屬性中 [**拼字檢查** 頁面](../../dlg/properties/spell/index) 上的 **進行拼字檢查** 核取方塊相對應。 |
| [`Highlight`](highlight) | 與組態屬性中 [**拼字檢查** 頁面](../../dlg/properties/spell/index) 上的 **醒目提示文字** 核取方塊相對應。 |
| [`Hyperlink`](hyperlink) | 與組態屬性中 [**拼字檢查** 頁面](../../dlg/properties/spell/index) 上的 **超連結** 核取方塊相對應。 |
| [`InTag`](intag) | 與組態屬性中 [**拼字檢查** 頁面](../../dlg/properties/spell/index) 上的 **標籤** 核取方塊相對應。 |
| [`Quote`](quote) | 與組態屬性中 [**拼字檢查** 頁面](../../dlg/properties/spell/index) 上的 **引用行** 核取方塊相對應。 |
| [`Rest`](rest) | 與組態屬性中 [**拼字檢查** 頁面](../../dlg/properties/spell/index) 上的 **未指定的文字** 核取方塊相對應。 |
| [`Script`](script) | 與組態屬性中 [**拼字檢查** 頁面](../../dlg/properties/spell/index) 上的 **指令碼** 核取方塊相對應。 |
| [`SingleQuotes`](singlequotes) | 與組態屬性中 [**拼字檢查** 頁面](../../dlg/properties/spell/index) 上的 **單引號中的字串** 核取方塊相對應。 |

## 範例

### \[JavaScript\]

以下範例只檢查註解中的拼字。

```javascript
cfg = document.Config;
cfg.Spell.Enabled = true;
cfg.Spell.Comment = true;
cfg.Spell.Rest = false;
cfg.Save();
```

## 版本

支援 EmEditor 10.00 或之後的版本。

```{toctree}
:hidden:
:maxdepth: 1
camelcase
comment
doublequotes
enabled
highlight
hyperlink
intag
quote
rest
script
singlequotes
```
