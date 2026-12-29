# SaveToFolderIfRecycleFailed プロパティ (BackupProp オブジェクト)

ネットワーク ドライブなど、ドライブにごみ箱がない場合に、バックアップをバックアップ フォルダーに保存するかどうかを指定します。構成のプロパティの [\[バックアップ\] ページ](../../dlg/properties/backup/index) の \[ごみ箱に保存できない場合、バックアップ フォルダーに保存\] チェック
ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.SaveToFolderIfRecycleFailed;
object.SaveToFolderIfRecycleFailed = b;
```

### \[VBScript\]

```vbscript
b = object.SaveToFolderIfRecycleFailed
object.SaveToFolderIfRecycleFailed = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Backup.SaveToFolderIfRecycleFailed = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
