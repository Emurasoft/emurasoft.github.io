# Percent 屬性 (FuzzyOptions 物件)

設定或檢索符合的字串必須有多相似，以 50 到 100 的百分比表示。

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

## 備註

值必須是 50 到 100。預設值為 75。

## 範例

### \[JavaScript\]

以下範例只會找到非常相似的字串。

```javascript
fz = editor.FuzzyOptions;
fz.Percent = 90;
fz.Save();
```

## 版本

支援 EmEditor Professional Version 22.0 或之後的版本。
