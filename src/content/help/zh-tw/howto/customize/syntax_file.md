# 新增語法檔案

語法檔案 (`.esy`) 包含程式設計語言的關鍵字和色彩。如果要使用 EmEditor 不支援的語言，或要與他人分享您的關鍵字，請建立語法檔案。

1. 選擇與您的語言相似的語言的[組態](config_select)，例如 Perl。
2. 在 **工具** 功能表中選擇 [**目前的組態屬性**](../../cmd/tools/customize)，然後開啟 [**醒目提示(1)** 頁面](../../dlg/properties/highlight1/index)。
3. 按一下 **匯出**，然後以新名稱儲存檔案。
4. 在 EmEditor 中開啟該檔案，變更選項和關鍵字，然後儲存檔案。
5. 為您的語言[建立組態](config_new)。
6. 在新組態的屬性中，開啟 **醒目提示(1)** 頁面，按一下 **匯入**，然後選擇您的檔案。

## 語言的選項

在檔案的開頭，每個選項各佔一行。

| 選項 | 值 |
| --- | --- |
| `#Highlight=` | `on` 表示以彩色顯示關鍵字，否則為 `off` |
| `#BeginTag=`、`#EndTag=` | 標籤前後的字元，例如 HTML 的 `<` 和 `>` |
| `#CommentBegin=`、`#CommentEnd=` | 註解前後的符號，例如 C++ 的 `/*` 和 `*/` |
| `#LineComment1=`、`#LineComment2=` | 表示從該處到行尾為註解的符號，例如 C++ 的 `//` |
| `#SingleQuote=`、`#DoubleQuote=` | `on` 表示以彩色顯示單引號或雙引號中的字串，否則為 `off` |
| `#ContinueQuote=` | 如果字串可以延續到下一行，則為 `on`，否則為 `off` |
| `#Escape=` | 讓引號可以成為字串一部分的字元，例如 `\` |
| `#ScriptBegin=`、`#ScriptEnd=` | 指令碼前後的符號，例如 PHP 的 `<?` 和 `?>` |
| `#SpecialSyntax=` | `HTML` 用於包含指令碼標籤的網頁，`HTML-Embedded` 用於 PHP 和 JSP，`Markdown` 用於 Markdown，否則為 `off` |
| `#HighlightBraces=` | `on` 表示醒目提示對應的括號，否則為 `off` |

這些選項與 [**醒目提示(2)** 頁面](../../dlg/properties/highlight2/index)上的選項相同。

## 關鍵字

每個關鍵字各寫一行。`#Keyword` 行會設定其下方所有關鍵字的選項。

```text
#Keyword color=1,word=on
if
else
#Keyword color=2,word=on,case=on
String
```

| 選項 | 值 |
| --- | --- |
| `color` | 色彩的編號。若要查看色彩，請開啟屬性的 [**顯示** 頁面](../../dlg/properties/display/index)，然後在清單中找到 **醒目提示(1)** 及其後的項目。 |
| `word` | `on` 表示只醒目提示完整的單字 |
| `case` | `on` 表示區分大寫和小寫 |
| `rightall` | `on` 表示同時醒目提示關鍵字右側的文字 |
| `rightall2` | 與 `rightall` 相同，但色彩會延續到視窗的邊緣 |
| `insidetag` | `on` 表示只在標籤中醒目提示關鍵字 |
| `regexp` | 如果關鍵字是[規則運算式](../search/search_regexp)，則為 `on` |

如果關鍵字包含 `#`、`;` 或 `^`，請在該字元前面輸入 `^`。

## 另請參閱

- [醒目提示指定的單字](usage_hilite)
- [建立新組態](config_new)
