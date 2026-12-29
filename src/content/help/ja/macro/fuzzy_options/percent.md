# Percent プロパティ (FuzzyOptions オブジェクト)

一致とみなすために必要な類似性を、50 から 100 までのパーセントで設定または取得します。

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

## 注意

値は 50 から 100 の範囲である必要があります。既定値は 75 です。

## 例

### \[JavaScript\]

次の例では、非常によく似た文字列だけを検索するように設定します。

```javascript
fz = editor.FuzzyOptions;
fz.Percent = 90;
fz.Save();
```

## バージョン

EmEditor Professional Version 22.0 以上で利用できます。
