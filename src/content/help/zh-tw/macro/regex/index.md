# Regex 物件

此物件使用 EmEditor 的規則運算式來搜尋字串。若要取得此物件，請使用 [`editor.regex`](../editor/regex)。另請參閱[收集或變更符合的字串 (教學)](../tutorial/tutorial_matches)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`Engine`](engine) | 設定或檢索規則運算式引擎類型。 |
| [`ExFlags`](ex_flags) | 設定或檢索擴充搜尋旗標。 |
| [`Flags`](flags) | 設定或檢索搜尋旗標。 |
| [`Fuzzy`](fuzzy) | 設定或檢索模糊比對旗標。 |
| [`Global`](global) | 設定或檢索 `Find` 是否從上一個符合的位置繼續搜尋，以及 `Replace` 是否取代所有符合的字串。預設值為 false。 |
| [`IgnoreCase`](ignore_case) | 設定或檢索規則運算式是否忽略大小寫。 |
| [`match`](match) | 檢索最後一個符合的 Matches 集合。 |
| [`OnlyWord`](only_word) | 設定或檢索規則運算式是否僅符合整個單字。 |
| [`Pattern`](pattern) | 設定或檢索規則運算式模式。 |
| [`SeparateCrLf`](separate_cr_lf) | 設定或檢索規則運算式是否分開處理 CR 以及 LF。 |

## 方法

| 方法 | 說明 |
| --- | --- |
| [`Find`](find) | 在指定的字串中搜尋規則運算式，如果找到符合的項目，則返回 Matches 集合。 |
| [`Replace`](replace) | 在指定的字串中搜尋規則運算式，並取代為指定的字串。 |
| [`Test`](test) | 測試整個字串是否與規則運算式相符。 |

## 範例

### \[JavaScript\]

以下範例會顯示文件中的所有數字。

```javascript
re = editor.regex;
re.Pattern = "\\d+";
re.Global = true;
strText = document.Text;
str = "";
while( m = re.Find( strText ) ) {
	str += m.Item( 0 ).Value + "\r\n";
}
alert( str );
```

## 版本

支援 EmEditor Professional Version 15.9 或之後的版本。

```{toctree}
:hidden:
:maxdepth: 1
engine
ex_flags
find
flags
fuzzy
global
ignore_case
match
only_word
pattern
replace
separate_cr_lf
test
```
