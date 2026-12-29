# Engine 屬性 (Regex 物件)

設定或檢索規則運算式引擎類型。

該值必須是下列值之一。

|     |     |
| --- | --- |
| 0 | 使用預設規則運算式引擎。 |
| eeExFindRegexBoost | 把 Boost.Regex 作為規則運算式引擎。 |
| eeExFindRegexOnigmo | 把 Onigmo 作為規則運算式引擎，Ruby 語法。 |
| eeExFindRegexOnigmoPerl | 使用 Onigmo 作為規則運算式引擎，Perl 語法。 |

### \[JavaScript\]

```javascript
n = reg.Engine;
reg.Engine = n;
```

### \[VBScript\]

```vbscript
n = reg.Engine
reg.Engine = n
```

## 範例

### \[JavaScript\]

以下範例會使用只有 Onigmo 引擎才有的功能：\h 會符合一個十六進位數字。

```javascript
re = editor.regex;
re.Engine = eeExFindRegexOnigmo;
re.Pattern = "\\h+";
alert( re.Find( "xyz 1F4" ).Item( 0 ).Value );
```

## 版本

支援 EmEditor Professional Version 15.9 或之後的版本。
