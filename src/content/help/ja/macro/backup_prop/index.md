# BackupProp オブジェクト

このオブジェクトには、構成のプロパティの [\[バックアップ\] ページ](../../dlg/properties/backup/index) の設定が含まれています。取得するには、[`Config` オブジェクト](../config/index)の [`Backup`](../config/backup) プロパティを使用します。設定を変更した後は、[`Save` メソッド](../config/save)を呼び出してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`Folder`](folder) | 構成のプロパティの [\[バックアップ\] ページ](../../dlg/properties/backup/index) の \[バックアップ フォルダー\] テキスト ボックスに相当します。 |
| [`RenameIfSameNameExists`](rename_if_same_name_exists) | 構成のプロパティの [\[バックアップ\] ページ](../../dlg/properties/backup/index) の \[同名のファイルが存在する場合はファイル名を変更する\] チェック ボックスに相当します。 |
| [`SaveToFolder`](save_to_folder) | 構成のプロパティの [\[バックアップ\] ページ](../../dlg/properties/backup/index) の \[バックアップをバックアップ フォルダーに保存\] チェック ボックスに相当します。 |
| [`SaveToFolderIfRecycleFailed`](save_to_folder_if_recycle_failed) | 構成のプロパティの [\[バックアップ\] ページ](../../dlg/properties/backup/index) の \[ごみ箱に保存できない場合、バックアップ フォルダーに保存\] チェック ボックスに相当します。 |
| [`SaveToSameFolder`](save_to_same_folder) | 構成のプロパティの [\[バックアップ\] ページ](../../dlg/properties/backup/index) の \[バックアップを保存するファイルと同じフォルダーに保存\] チェック ボックスに相当します。 |
| [`UseRecycleBin`](use_recycle_bin) | 構成のプロパティの [\[バックアップ\] ページ](../../dlg/properties/backup/index) の \[バックアップをごみ箱に保存\] チェック ボックスに相当します。 |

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
