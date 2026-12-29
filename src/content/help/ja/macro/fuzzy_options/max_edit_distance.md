# MaxEditDistance プロパティ (FuzzyOptions オブジェクト)

一致する文字列に許容する、異なる文字の最大数を、1 から 5 の範囲で設定または取得します。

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

## 注意

値は 1 から 5 の範囲である必要があります。既定値は 2 です。

## 例

### \[JavaScript\]

次の例では、異なる文字を 1 文字だけ許可するように設定します。

```javascript
fz = editor.FuzzyOptions;
fz.MaxEditDistance = 1;
fz.Save();
```

## バージョン

EmEditor Professional Version 22.0 以上で利用できます。
