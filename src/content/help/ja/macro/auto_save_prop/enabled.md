# Enabled プロパティ (AutoSaveProp オブジェクト)

文書を一定の間隔で自動的に保存するかどうかを指定します。構成のプロパティの [\[自動保存\] ページ](../../dlg/properties/autosave/index) の
\[自動保存\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.Enabled;
object.Enabled = b;
```

### \[VBScript\]

```vbscript
b = object.Enabled
object.Enabled = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.AutoSave.Enabled = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
