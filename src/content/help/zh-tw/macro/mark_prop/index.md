# MarkProp 物件

此物件包含 **組態屬性** 中 [**段落標記**頁面](../../dlg/properties/marks/index) 的設定。若要取得此物件，請使用 [`Config` 物件](../config/index)的 [`Mark`](../config/mark) 屬性。變更設定之後，請呼叫 [`Save` 方法](../config/save)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`CrLfDifferent`](cr_lf_different) | 與組態屬性中 [**段落標記** 頁面](../../dlg/properties/marks/index) 上的 **以不同標記顯示 CR 和 LF** 核取方塊相對應。 |
| [`ShowControlCharacters`](show_control_characters) | 與組態屬性中 [**段落標記** 頁面](../../dlg/properties/marks/index) 上的 **顯示控制字元** 核取方塊相對應。 |
| [`ShowDBSpaces`](show_db_spaces) | 與組態屬性中 [**段落標記** 頁面](../../dlg/properties/marks/index) 上的 **顯示全形空格** 核取方塊相對應。 |
| [`ShowEOF`](show_eof) | 與組態屬性中 [**段落標記** 頁面](../../dlg/properties/marks/index) 上的 **顯示檔案末尾** 核取方塊相對應。 |
| [`ShowIndentGuides`](show_indent_guides) | 與組態屬性中 [**段落標記** 頁面](../../dlg/properties/marks/index) 上的 **顯示縮排輔助線** 核取方塊相對應。 |
| [`ShowReturns`](show_returns) | 與組態屬性中 [**段落標記** 頁面](../../dlg/properties/marks/index) 上的 **顯示換行字元** 核取方塊相對應。 |
| [`ShowSpaces`](show_spaces) | 與組態屬性中 [**段落標記** 頁面](../../dlg/properties/marks/index) 上的 **顯示空格** 核取方塊相對應。 |
| [`ShowTabs`](show_tabs) | 與組態屬性中 [**段落標記** 頁面](../../dlg/properties/marks/index) 上的 **顯示定位點** 核取方塊相對應。 |
| [`ShowUserDefinedGuides`](show_user_defined_guides) | 與組態屬性中 [**段落標記** 頁面](../../dlg/properties/marks/index) 上的 **顯示使用者定義的輔助線** 核取方塊相對應。 |

## 範例

### \[JavaScript\]

以下範例會顯示空格和 Tab。

```javascript
cfg = document.Config;
cfg.Mark.ShowSpaces = true;
cfg.Mark.ShowTabs = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。

```{toctree}
:hidden:
:maxdepth: 1
cr_lf_different
show_control_characters
show_db_spaces
show_eof
show_indent_guides
show_returns
show_spaces
show_tabs
show_user_defined_guides
```
