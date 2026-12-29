# MarkProp 物件

此物件包含 **組態屬性** 中 [**段落標記**頁面](../../dlg/properties/marks/index) 的設定。若要取得此物件，請使用 [`Config` 物件](../config/index)的 [`Mark`](../config/mark) 屬性。變更設定之後，請呼叫 [`Save` 方法](../config/save)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`CrLfDifferent`](cr_lf_different) | 指定是否以不同的標記顯示 CR 和 LF。 |
| [`ShowControlCharacters`](show_control_characters) | 指定是否顯示控制字元。 |
| [`ShowDBSpaces`](show_db_spaces) | 指定是否以標記顯示全形空格。 |
| [`ShowEOF`](show_eof) | 指定是否以標記顯示文件的結尾。 |
| [`ShowIndentGuides`](show_indent_guides) | 指定是否以垂直線顯示縮排。 |
| [`ShowReturns`](show_returns) | 指定是否以標記顯示換行字元。 |
| [`ShowSpaces`](show_spaces) | 指定是否以標記顯示空格。 |
| [`ShowTabs`](show_tabs) | 指定是否以標記顯示 Tab。 |
| [`ShowUserDefinedGuides`](show_user_defined_guides) | 指定是否顯示您定義的垂直線。 |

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
