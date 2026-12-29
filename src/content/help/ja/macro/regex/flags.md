# Flags プロパティ (Regex オブジェクト)

検索フラグを設定または取得します。 [`IgnoreCase`](ignore_case) プロパティと [`OnlyWord`](only_word) プロパティは、この値の eeFindReplaceCase フラグと eeFindReplaceOnlyWord フラグを変更します。

### \[JavaScript\]

```javascript
n = reg.Flags;
reg.Flags = n;
```

### \[VBScript\]

```vbscript
n = reg.Flags
reg.Flags = n
```

## 例

### \[JavaScript\]

次の例では、大文字と小文字を区別し、単語のみを検索します。

```javascript
re = editor.regex;
re.Flags = eeFindReplaceRegExp | eeFindReplaceCase | eeFindReplaceOnlyWord;
re.Pattern = "IT";
alert( re.Find( "it ITEM IT" ).Item( 0 ).FirstIndex );
```

## バージョン

EmEditor Professional Version 26.1 以上で利用できます。
