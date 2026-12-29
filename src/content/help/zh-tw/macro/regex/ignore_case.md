# IgnoreCase 屬性 (Regex 物件)

設定或檢索規則運算式是否忽略大小寫。

### \[JavaScript\]

```javascript
b = reg.IgnoreCase;
reg.IgnoreCase = b;
```

### \[VBScript\]

```vbscript
b = reg.IgnoreCase
reg.IgnoreCase = b
```

## 範例

### \[JavaScript\]

以下範例會顯示 true，因為會忽略字母的大小寫。

```javascript
re = editor.regex;
re.Pattern = "Apple";
re.IgnoreCase = true;
alert( re.Test( "apple" ) );
```

## 版本

支援 EmEditor Professional Version 15.9 或之後的版本。
