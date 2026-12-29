# Match 物件

此物件是符合規則運算式的字串。若要取得此物件，請使用 [`Matches` 集合](../matches/index)，此集合由 `Regex` 物件的 [`Find` 方法](../regex/find)傳回。另請參閱[收集或變更符合的字串 (教學)](../tutorial/tutorial_matches)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`FirstIndex`](first_index) | 一個唯讀值，表示符合的項目在原始字串中的位置 (從零開始)。 |
| [`Length`](length) | 一個包含符合字串總長度的唯讀值。 |
| [`Value`](value) | 一個包含符合值或文字的唯讀值。 |

## 範例

### \[JavaScript\]

以下範例會顯示文件中的第一個數字，以及該數字在文字中的位置。

```javascript
re = editor.regex;
re.Pattern = "\\d+";
m = re.Find( document.Text );
if( m ) {
	alert( m.Item( 0 ).Value + ", " + m.Item( 0 ).FirstIndex );
}
```

## 版本

支援 EmEditor Professional Version 15.9 或之後的版本。

```{toctree}
:hidden:
:maxdepth: 1
first_index
length
value
```
