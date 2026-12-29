# MaxEditDistance 屬性 (FuzzyOptions 物件)

設定或檢索符合的字串最多可以有幾個不同的字元，範圍為 1 到 5。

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

## 備註

值必須是 1 到 5。預設值為 2。

## 範例

### \[JavaScript\]

以下範例只允許一個不同的字元。

```javascript
fz = editor.FuzzyOptions;
fz.MaxEditDistance = 1;
fz.Save();
```

## 版本

支援 EmEditor Professional Version 22.0 或之後的版本。
