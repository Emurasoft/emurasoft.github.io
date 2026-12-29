# Enabled プロパティ (NoWrapItem オブジェクト)

単語を行末で分割しないようにするかどうかを指定します。

### \[JavaScript\]

```javascript
b = item.Enabled;
item.Enabled = b;
```

### \[VBScript\]

```vbscript
b = item.Enabled
item.Enabled = b
```

## 例

### \[JavaScript\]

次の例では、単語を追加し、その後でオフにします。

```javascript
cfg = document.Config;
cfg.NoWrap.List.Add( "New York", true );
cfg.NoWrap.List.Item( "New York" ).Enabled = false;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
