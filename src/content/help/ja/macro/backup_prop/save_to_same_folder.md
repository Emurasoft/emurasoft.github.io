# SaveToSameFolder プロパティ (BackupProp オブジェクト)

ファイルを保存するたびに、以前のファイルを同じフォルダーに残すかどうかを指定します。構成のプロパティの [\[バックアップ\] ページ](../../dlg/properties/backup/index) の
\[バックアップを保存するファイルと同じフォルダーに保存\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.SaveToSameFolder;
object.SaveToSameFolder = b;
```

### \[VBScript\]

```vbscript
b = object.SaveToSameFolder
object.SaveToSameFolder = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Backup.SaveToSameFolder = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
