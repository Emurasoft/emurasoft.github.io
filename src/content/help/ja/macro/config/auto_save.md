# AutoSave プロパティ (Config オブジェクト)

[AutoSaveProp オブジェクト](../auto_save_prop/index) を取得します。

### \[JavaScript\]

```javascript
obj = object.AutoSave;
```

### \[VBScript\]

```vbscript
Set obj = object.AutoSave
```

## 例

### \[JavaScript\]

次の例では、自動保存をオンにし、5 分ごとに保存します。

```javascript
cfg = document.Config;
cfg.AutoSave.Enabled = true;
cfg.AutoSave.Interval = 5;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
