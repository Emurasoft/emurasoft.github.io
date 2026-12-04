# Test 方法 (Regex 对象)

测试正则表达式是否与指定字符串成功匹配。

## 

### \[JavaScript\]

```javascript
b  = reg.Test( strText );
```

### \[VBScript\]

```vbscript
b  = reg.Test( strText )
```

## 参数

_strText_

指定一个要测试的字符串。

## 返回值

返回 True 如果正则表达式成功与指定字符串匹配，否则返回 False。

## 示例

### \[JavaScript\]

```javascript
re = editor.regex;
re.Engine = eeExFindRegexOnigmo;
re.Pattern = "^[A-Z0-9.\%+-]+@[A-Z0-9.-]+\\\.[A-Z]{2,}$";
re.IgnoreCase = true;
b = re.Test( "john@test.com" );
if( b ) alert( "正则表达式匹配" );
```

### \[VBScript\]

```vbscript
Set re = editor.regex
re.Engine = eeExFindRegexOnigmo
re.Pattern = "^[A-Z0-9.\%+-]+@[A-Z0-9.-]+\\.[A-Z]{2,}$"
re.IgnoreCase = True
b = re.Test( "john@test.com" )
If b Then alert( "正则表达式匹配" )
```

## 版本

支持 EmEditor Professional Version 15.9 或之后的版本。
