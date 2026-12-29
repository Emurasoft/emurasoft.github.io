# RenameIfSameNameExists プロパティ (BackupProp オブジェクト)

同じ名前のファイルが存在する場合に、バックアップに別の名前を付けるかどうかを指定します。構成のプロパティの [\[バックアップ\] ページ](../../dlg/properties/backup/index) の
\[同名のファイルが存在する場合はファイル名を変更する\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.RenameIfSameNameExists;
object.RenameIfSameNameExists = b;
```

### \[VBScript\]

```vbscript
b = object.RenameIfSameNameExists
object.RenameIfSameNameExists = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Backup.RenameIfSameNameExists = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
