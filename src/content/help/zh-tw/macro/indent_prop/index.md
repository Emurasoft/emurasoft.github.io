# IndentProp 物件

此物件包含 **組態屬性** 中 [**Tab/縮排**對話方塊](../../dlg/properties/general/indent/index) 的設定。若要取得此物件，請使用 [`Config` 物件](../config/index)的 [`Indent`](../config/indent) 屬性。變更設定之後，請呼叫 [`Save` 方法](../config/save)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`AutoIndent`](auto_indent) | 指定新行是否以與上一行相同的縮排開始。 |
| [`Begin`](begin) | 指定讓下一行增加縮排的字元。 |
| [`End`](end) | 指定讓該行減少縮排的字元。 |
| [`EndOfStatement`](end_of_statement) | 指定語句結尾的字元。 |
| [`IgnoreAfter`](ignore_after) | 指定規則運算式。在符合此規則運算式的行之後，縮排不會自動變更。 |
| [`IndentColumns`](indent_columns) | 指定一層縮排的寬度，以字元數為單位。 |
| [`InsertSpaces`](insert_spaces) | 指定按 Tab 鍵時是否插入空格來代替 Tab。 |
| [`RegExp`](reg_exp) | 指定 [`Begin`](begin)、[`End`](end) 和 [`EndOfStatement`](end_of_statement) 屬性是否為規則運算式。 |
| [`TabColumns`](tab_columns) | 指定 Tab 的寬度，以字元數為單位。 |
| [`WrapIndent`](wrap_indent) | 指定一行自動換行後的部分是否從該行的縮排位置開始。 |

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
