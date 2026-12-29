# Engine プロパティ (Regex オブジェクト)

正規表現エンジンの種類を設定または取得します。

この値は、以下のいずれかになります。

|     |     |
| --- | --- |
| 0 | 既定の正規表現エンジンを使用します。 |
| eeExFindRegexBoost | Boost.Regex を正規表現エンジンとして使用します。 |
| eeExFindRegexOnigmo | 正規表現エンジンとして Onigmo を使用し、Ruby 構文を使用します。 |
| eeExFindRegexOnigmoPerl | 正規表現エンジンとして Onigmo を使用し、Perl 構文を使用します。 |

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

## 例

### \[JavaScript\]

次の例では、Onigmo エンジンだけにある機能を使用します。\h は 16 進数の 1 文字に一致します。

```javascript
re = editor.regex;
re.Engine = eeExFindRegexOnigmo;
re.Pattern = "\\h+";
alert( re.Find( "xyz 1F4" ).Item( 0 ).Value );
```

## バージョン

EmEditor Professional Version 15.9 以上で利用できます。
