# NoWrap プロパティ (Config オブジェクト)

[NoWrapProp オブジェクト](../no_wrap_prop/index) 取得します。

### \[JavaScript\]

```javascript
obj = object.NoWrap;
```

### \[VBScript\]

```vbscript
Set obj = object.NoWrap
```

## 例

### \[JavaScript\]

次の例では、行末で分割しない単語を追加します。

```javascript
cfg = document.Config;
cfg.NoWrap.Enabled = true;
cfg.NoWrap.List.Add( "New York", true );
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
