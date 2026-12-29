# Percent 属性 (FuzzyOptions 对象)

用 50 到 100 的百分比设置或检索匹配项所需的相似度。

### \[JavaScript\]

```javascript
n = obj.Percent;
obj.Percent = n;
```

### \[VBScript\]

```vbscript
n = obj.Percent
obj.Percent = n
```

## 备注

该值必须是 50 到 100。默认值为 75。

## 示例

### \[JavaScript\]

下面的示例只查找非常相似的字符串。

```javascript
fz = editor.FuzzyOptions;
fz.Percent = 90;
fz.Save();
```

## 版本

支持 EmEditor Professional Version 22.0 或之后的版本。
