# Indent プロパティ (Config オブジェクト)

[IndentProp オブジェクト](../indent_prop/index) を取得します。

### \[JavaScript\]

```javascript
obj = object.Indent;
```

### \[VBScript\]

```vbscript
Set obj = object.Indent
```

## 例

### \[JavaScript\]

次の例では、タブの代わりに 4 つの空白を使用するように設定します。

```javascript
cfg = document.Config;
cfg.Indent.TabColumns = 4;
cfg.Indent.IndentColumns = 4;
cfg.Indent.InsertSpaces = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
