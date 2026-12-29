# SaveToFolder プロパティ (BackupProp オブジェクト)

ファイルを保存するたびに、以前のファイルをバックアップ フォルダーにコピーするかどうかを指定します。構成のプロパティの [\[バックアップ\] ページ](../../dlg/properties/backup/index) の \[バックアップをバックアップ フォルダーに保存\] に相当します。

### \[JavaScript\]

```javascript
b = object.SaveToFolder;
object.SaveToFolder = b;
```

### \[VBScript\]

```vbscript
b = object.SaveToFolder
object.SaveToFolder = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Backup.SaveToFolder = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
