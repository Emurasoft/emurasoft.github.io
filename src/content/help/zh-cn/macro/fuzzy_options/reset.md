# Reset 方法 (FuzzyOptions 对象)

将模糊选项重置为默认值。

### \[JavaScript\]

```javascript
obj.Reset();
```

### \[VBScript\]

```vbscript
obj.Reset
```

## 示例

### \[JavaScript\]

下面的示例将模糊匹配的选项恢复为默认值，并保存这些选项。

```javascript
fz = editor.FuzzyOptions;
fz.Reset();
fz.Save();
```

## 版本

支持 EmEditor Professional Version 22.0 或之后的版本。
