# ExFlags 属性 (Regex 对象)

设置或检索扩展搜索标志。[`Engine`](engine)、[`SeparateCrLf`](separate_cr_lf) 和 [`Fuzzy`](fuzzy) 属性会更改此值中的 eeExFindRegexBoost、eeExFindRegexOnigmo、eeExFindSeparateCRLF 和 eeExFindFuzzy 标志。

### \[JavaScript\]

```javascript
n = reg.ExFlags;
reg.ExFlags = n;
```

### \[VBScript\]

```vbscript
n = reg.ExFlags
reg.ExFlags = n
```

## 版本

支持 EmEditor Professional Version 26.1 或之后的版本。
