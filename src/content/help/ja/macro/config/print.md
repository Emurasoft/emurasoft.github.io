# Print プロパティ (Config オブジェクト)

[PrintProp オブジェクト](../print_prop/index) を取得します。

### \[JavaScript\]

```javascript
obj = object.Print;
```

### \[VBScript\]

```vbscript
Set obj = object.Print
```

## 例

### \[JavaScript\]

次の例では、行番号を印刷するように設定します。

```javascript
cfg = document.Config;
cfg.Print.ShowLineNumbers = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
