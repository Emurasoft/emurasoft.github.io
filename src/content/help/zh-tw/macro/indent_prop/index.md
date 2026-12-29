# IndentProp 物件

此物件包含 **組態屬性** 中 [**Tab/縮排**對話方塊](../../dlg/properties/general/indent/index) 的設定。若要取得此物件，請使用 [`Config` 物件](../config/index)的 [`Indent`](../config/indent) 屬性。變更設定之後，請呼叫 [`Save` 方法](../config/save)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`AutoIndent`](auto_indent) | 與 [**Tab/縮排** 對話方塊](../../dlg/properties/general/indent/index) 上的 **啟用自動縮排** 核取方塊相對應。 |
| [`Begin`](begin) | 與 [**Tab/縮排** 對話方塊](../../dlg/properties/general/indent/index) 上的 **開始縮排** 文字方塊相對應。 |
| [`End`](end) | 與 [**Tab/縮排** 對話方塊](../../dlg/properties/general/indent/index) 上的 **結束縮排** 文字方塊相對應。 |
| [`EndOfStatement`](end_of_statement) | 與 [**Tab/縮排** 對話方塊](../../dlg/properties/general/indent/index) 上的 **語句結尾** 文字方塊相對應。 |
| [`IgnoreAfter`](ignore_after) | 與 [**Tab/縮排** 對話方塊](../../dlg/properties/general/indent/index) 上的 **忽略規則運算式後的內容** 文字方塊相對應。 |
| [`IndentColumns`](indent_columns) | 與 [**Tab/縮排** 對話方塊](../../dlg/properties/general/indent/index) 上的 **縮排間距** 文字方塊相對應。 |
| [`InsertSpaces`](insert_spaces) | 與 [**Tab/縮排** 對話方塊](../../dlg/properties/general/indent/index) 上的 **以空格取代 Tab** 核取方塊相對應。 |
| [`RegExp`](reg_exp) | 與 [**Tab/縮排** 對話方塊](../../dlg/properties/general/indent/index) 上的 **使用規則運算式** 核取方塊相對應。 |
| [`TabColumns`](tab_columns) | 與 [**Tab/縮排** 對話方塊](../../dlg/properties/general/indent/index) 上的 **Tab 間距** 文字方塊相對應。 |
| [`WrapIndent`](wrap_indent) | 與 [**Tab/縮排** 對話方塊](../../dlg/properties/general/indent/index) 上的 **換行縮排** 核取方塊相對應。 |

## 範例

### \[JavaScript\]

以下範例會使用四個空格來代替 Tab。

```javascript
cfg = document.Config;
cfg.Indent.TabColumns = 4;
cfg.Indent.IndentColumns = 4;
cfg.Indent.InsertSpaces = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。

```{toctree}
:hidden:
:maxdepth: 1
auto_indent
begin
end
end_of_statement
ignore_after
indent_columns
insert_spaces
reg_exp
tab_columns
wrap_indent
```
