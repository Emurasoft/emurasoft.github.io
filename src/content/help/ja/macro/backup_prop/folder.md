# Folder プロパティ (BackupProp オブジェクト)

バックアップ フォルダーを指定します。「backup」のように、円記号 (バックスラッシュ) を含まない名前を指定すると、各ファイルのフォルダーのサブフォルダーになります。構成のプロパティの [\[バックアップ\] ページ](../../dlg/properties/backup/index) の
\[バックアップ フォルダー\] テキスト ボックスに相当します。

### \[JavaScript\]

```javascript
s = object.Folder;
object.Folder = s;
```

### \[VBScript\]

```vbscript
s = object.Folder
object.Folder = s
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Backup.Folder = "C:\\Backup";
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
