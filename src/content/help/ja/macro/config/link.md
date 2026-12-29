# Link プロパティ (Config オブジェクト)

[LinkProp オブジェクト](../link_prop/index) を取得します。

### \[JavaScript\]

```javascript
obj = object.Link;
```

### \[VBScript\]

```vbscript
Set obj = object.Link
```

## 例

### \[JavaScript\]

次の例では、ダブル クリックした場合にだけリンクが開くように設定します。

```javascript
cfg = document.Config;
cfg.Link.DoubleClickOnly = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
