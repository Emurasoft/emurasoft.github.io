# BackupProp オブジェクト

このオブジェクトには、構成のプロパティの [\[バックアップ\] ページ](../../dlg/properties/backup/index) の設定が含まれています。取得するには、[`Config` オブジェクト](../config/index)の [`Backup`](../config/backup) プロパティを使用します。設定を変更した後は、[`Save` メソッド](../config/save)を呼び出してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`Folder`](folder) | バックアップ フォルダーを指定します。「backup」のように、円記号 (バックスラッシュ) を含まない名前を指定すると、各ファイルのフォルダーのサブフォルダーになります。 |
| [`RenameIfSameNameExists`](rename_if_same_name_exists) | 同じ名前のファイルが存在する場合に、バックアップに別の名前を付けるかどうかを指定します。 |
| [`SaveToFolder`](save_to_folder) | ファイルを保存するたびに、以前のファイルをバックアップ フォルダーにコピーするかどうかを指定します。 |
| [`SaveToFolderIfRecycleFailed`](save_to_folder_if_recycle_failed) | ネットワーク ドライブなど、ドライブにごみ箱がない場合に、バックアップをバックアップ フォルダーに保存するかどうかを指定します。 |
| [`SaveToSameFolder`](save_to_same_folder) | ファイルを保存するたびに、以前のファイルを同じフォルダーに残すかどうかを指定します。 |
| [`UseRecycleBin`](use_recycle_bin) | ファイルを保存するたびに、以前のファイルをごみ箱に入れるかどうかを指定します。 |

## 例

### \[JavaScript\]

次の例では、バックアップをごみ箱に保存するように設定します。

```javascript
cfg = document.Config;
cfg.Backup.UseRecycleBin = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。

```{toctree}
:hidden:
:maxdepth: 1
folder
rename_if_same_name_exists
save_to_folder
save_to_folder_if_recycle_failed
save_to_same_folder
use_recycle_bin
```
