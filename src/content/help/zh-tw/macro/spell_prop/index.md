# SpellProp 物件

此物件包含 **組態屬性** 中 [**拼字檢查**頁面](../../dlg/properties/spell/index) 的設定。若要取得此物件，請使用 [`Config` 物件](../config/index)的 [`Spell`](../config/spell) 屬性。變更設定之後，請呼叫 [`Save` 方法](../config/save)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`CamelCase`](camelcase) | 指定是否將名稱（例如 "colorList"）的各個部分當作單字來檢查。 |
| [`Comment`](comment) | 指定是否檢查註解。 |
| [`DoubleQuotes`](doublequotes) | 指定是否檢查雙引號內的字串。 |
| [`Enabled`](enabled) | 指定是否在輸入時檢查拼字。 |
| [`Highlight`](highlight) | 指定是否檢查醒目提示的單字。 |
| [`Hyperlink`](hyperlink) | 指定是否檢查連結。 |
| [`InTag`](intag) | 指定是否檢查標籤內的文字。 |
| [`Quote`](quote) | 指定是否檢查引用行。 |
| [`Rest`](rest) | 指定是否檢查其他所有文字。 |
| [`Script`](script) | 指定是否檢查指令碼。 |
| [`SingleQuotes`](singlequotes) | 指定是否檢查單引號內的字串。 |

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
