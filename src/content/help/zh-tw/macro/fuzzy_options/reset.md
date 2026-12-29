# Reset 方法 (FuzzyOptions 物件)

將模糊選項重設為預設值。

### \[JavaScript\]

```javascript
obj.Reset();
```

### \[VBScript\]

```vbscript
obj.Reset
```

## 範例

### \[JavaScript\]

以下範例會將模糊比對的選項還原為預設值，並儲存這些選項。

```javascript
fz = editor.FuzzyOptions;
fz.Reset();
fz.Save();
```

## 版本

支援 EmEditor Professional Version 22.0 或之後的版本。
