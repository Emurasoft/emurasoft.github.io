# AutoSaveProp オブジェクト

このオブジェクトには、構成のプロパティの [\[自動保存\] ページ](../../dlg/properties/autosave/index) の設定が含まれています。取得するには、[`Config` オブジェクト](../config/index)の [`AutoSave`](../config/auto_save) プロパティを使用します。設定を変更した後は、[`Save` メソッド](../config/save)を呼び出してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`Enabled`](enabled) | 構成のプロパティの [\[自動保存\] ページ](../../dlg/properties/autosave/index) の \[自動保存\] チェック ボックスに相当します。 |
| [`Folder`](folder) | 構成のプロパティの [\[自動保存\] ページ](../../dlg/properties/autosave/index) の \[自動保存フォルダー\] テキスト ボックスに相当します。 |
| [`Interval`](interval) | 構成のプロパティの [\[自動保存\] ページ](../../dlg/properties/autosave/index) の \[分毎\] テキスト ボックスに相当します。 |
| [`RenameIfSameNameExists`](rename_if_same_name_exists) | 構成のプロパティの [\[自動保存\] ページ](../../dlg/properties/autosave/index) の \[同名のファイルが存在する場合はファイル名を変更する\] チェック ボックス相当します。 |
| [`SaveToFolder`](save_to_folder) | 構成のプロパティの [\[自動保存\] ページ](../../dlg/properties/autosave/index) の \[自動保存フォルダーに保存\] チェック ボックスに相当します。 |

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

```{toctree}
:hidden:
:maxdepth: 1
enabled
folder
interval
rename_if_same_name_exists
save_to_folder
```
