# OnlyWord 屬性 (Regex 物件)

設定或檢索規則運算式是否僅符合整個單字。

### \[JavaScript\]

```javascript
b = reg.OnlyWord;
reg.OnlyWord = b;
```

### \[VBScript\]

```vbscript
b = reg.OnlyWord
reg.OnlyWord = b
```

## 範例

### \[JavaScript\]

以下範例會找到單字「app」，但不會找到「apple」。範例會顯示 6，也就是第二個單字的位置。

```javascript
re = editor.regex;
re.Pattern = "app";
re.OnlyWord = true;
m = re.Find( "apple app" );
alert( m.Item( 0 ).FirstIndex );
```

## 版本

支援 EmEditor Professional Version 15.9 或之後的版本。
