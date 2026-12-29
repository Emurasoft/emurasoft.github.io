# MaxEditDistance 属性 (FuzzyOptions 对象)

设置或检索匹配项中最多允许有多少个不同的字符，范围为 1 到 5。

### \[JavaScript\]

```javascript
n = obj.MaxEditDistance;
obj.MaxEditDistance = n;
```

### \[VBScript\]

```vbscript
n = obj.MaxEditDistance
obj.MaxEditDistance = n
```

## 备注

该值必须是 1 到 5。默认值为 2。

## 示例

### \[JavaScript\]

下面的示例只允许一个不同的字符。

```javascript
fz = editor.FuzzyOptions;
fz.MaxEditDistance = 1;
fz.Save();
```

## 版本

支持 EmEditor Professional Version 22.0 或之后的版本。
