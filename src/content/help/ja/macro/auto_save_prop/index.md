# AutoSaveProp オブジェクト

このオブジェクトには、構成のプロパティの [\[自動保存\] ページ](../../dlg/properties/autosave/index) の設定が含まれています。取得するには、[`Config` オブジェクト](../config/index)の [`AutoSave`](../config/auto_save) プロパティを使用します。設定を変更した後は、[`Save` メソッド](../config/save)を呼び出してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`Enabled`](enabled) | 文書を一定の間隔で自動的に保存するかどうかを指定します。 |
| [`Folder`](folder) | 自動保存したファイルの保存先フォルダーを指定します。[`SaveToFolder`](save_to_folder) プロパティが true の場合にだけ使用されます。 |
| [`Interval`](interval) | 文書を自動的に保存する間隔を、分単位で指定します。 |
| [`RenameIfSameNameExists`](rename_if_same_name_exists) | 同じ名前のファイルが存在する場合に、自動保存するファイルに別の名前を付けるかどうかを指定します。 |
| [`SaveToFolder`](save_to_folder) | 自動保存する時に、元のファイルを置き換えずに、自動保存フォルダーに保存するかどうかを指定します。無題の文書は、このプロパティが true の場合にだけ保存されます。 |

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
