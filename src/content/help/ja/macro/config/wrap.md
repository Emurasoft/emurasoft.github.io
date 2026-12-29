# Wrap プロパティ (Config オブジェクト)

[WrapProp オブジェクト](../wrap_prop/index) を取得します。

### \[JavaScript\]

```javascript
obj = object.Wrap;
```

### \[VBScript\]

```vbscript
Set obj = object.Wrap
```

## 例

### \[JavaScript\]

次の例では、単語を行末で分割しないように設定します。

```javascript
cfg = document.Config;
cfg.Wrap.WordWrap = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
