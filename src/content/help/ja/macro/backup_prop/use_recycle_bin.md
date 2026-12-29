# UseRecycleBin プロパティ (BackupProp オブジェクト)

ファイルを保存するたびに、以前のファイルをごみ箱に入れるかどうかを指定します。構成のプロパティの [\[バックアップ\] ページ](../../dlg/properties/backup/index) の \[バックアップをごみ箱に保存\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.UseRecycleBin;
object.UseRecycleBin = b;
```

### \[VBScript\]

```vbscript
b = object.UseRecycleBin
object.UseRecycleBin = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Backup.UseRecycleBin = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
