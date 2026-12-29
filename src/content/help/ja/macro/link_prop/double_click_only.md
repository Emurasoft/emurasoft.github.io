# DoubleClickOnly プロパティ (LinkProp オブジェクト)

リンクなどのアクティブな文字列を、1 回のクリックでは開かないようにするかどうかを指定します。構成のプロパティの [\[リンク\] ページ](../../dlg/properties/link/index) の \[ダブル クリックのみ有効\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.DoubleClickOnly;
object.DoubleClickOnly = b;
```

### \[VBScript\]

```vbscript
b = object.DoubleClickOnly
object.DoubleClickOnly = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Link.DoubleClickOnly = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
