# FileSaveProp オブジェクト

このオブジェクトには、構成のプロパティの [\[保存時の詳細\] ダイアログ ボックス](../../dlg/properties/file/save_details/index) の設定が含まれています。取得するには、[`Config` オブジェクト](../config/index)の [`FileSave`](../config/file_save) プロパティを使用します。設定を変更した後は、[`Save` メソッド](../config/save)を呼び出してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`AlwaysEnabled`](always_enabled) | [\[保存時の詳細\] ダイアログ ボックス](../../dlg/properties/file/save_details/index) の \[変更がなくても保存を有効\] チェック ボックスに相当します。 |
| [`DefaultExtension`](default_extension) | 構成のプロパティの [\[ファイル\]](../../dlg/properties/file/index) ページの \[既定の拡張子\] テキスト ボックスに相当します。 |
| [`DeleteEmpty`](delete_empty) | [\[保存時の詳細\] ダイアログ ボックス](../../dlg/properties/file/save_details/index) の \[保存時、空のファイルは削除\] チェック ボックスに相当します。 |
| [`DeleteSpacesAtEnd`](delete_spaces_at_end) | [\[保存時の詳細\] ダイアログ ボックス](../../dlg/properties/file/save_details/index) の \[行末の空白を削除\] チェック ボックスに相当します。 |
| [`Encoding`](encoding) | [\[保存時の詳細\] ダイアログ ボックス](../../dlg/properties/file/save_details/index) の \[エンコード\] ドロップダウン リスト ボックスに相当します。 |
| [`InsertReturns`](insert_returns) | [\[保存時の詳細\] ダイアログ ボックス](../../dlg/properties/file/save_details/index) の \[保存時、改行コードを挿入\] チェック ボックスに相当します。 |
| [`NamedEntity`](named_entity) | [\[保存時の詳細\] ダイアログ ボックス](../../dlg/properties/file/save_details/index) の \[名前による実体参照を使用する\] チェック ボックスに相当します。 |
| [`NameUntitled`](name_untitled) | [\[保存時の詳細\] ダイアログ ボックス](../../dlg/properties/file/save_details/index) の \[自動的に無題の文書に名前を付ける\] チェック ボックスに相当します。 |
| [`NumericEntity`](numeric_entity) | [\[保存時の詳細\] ダイアログ ボックス](../../dlg/properties/file/save_details/index) の \[Unicode文字をHTML/XMLの文字参照として保存\] チェック ボックスに相当します。 |
| [`PromptRename`](prompt_rename) | [\[保存時の詳細\] ダイアログ ボックス](../../dlg/properties/file/save_details/index) の \[名前を変更時、以前のファイルを削除で警告\] チェック ボックスに相当します。 |
| [`PromptUnicode`](prompt_unicode) | [\[保存時の詳細\] ダイアログ ボックス](../../dlg/properties/file/save_details/index) の \[Unicode文字をシステム既定エンコード保存で警告\] チェック ボックスに相当します。 |
| [`ReturnMethod`](return_method) | [\[保存時の詳細\] ダイアログ ボックス](../../dlg/properties/file/save_details/index) の \[改行コード\] ドロップダウン リスト ボックスに相当します。 |
| [`TabsAsSpaces`](tabs_as_spaces) | [\[保存時の詳細\] ダイアログ ボックス](../../dlg/properties/file/save_details/index) の \[保存時、タブをスペースに変換\] チェック ボックスに相当します。 |
| [`UnicodeSignature`](unicode_signature) | [\[保存時の詳細\] ダイアログ ボックス](../../dlg/properties/file/save_details/index) の \[Unicodeサイン(BOM)を付ける\] チェック ボックスに相当します。 |

## 例

### \[JavaScript\]

次の例では、ファイルを保存するたびに、行末の空白を削除するように設定します。

```javascript
cfg = document.Config;
cfg.FileSave.DeleteSpacesAtEnd = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。

```{toctree}
:hidden:
:maxdepth: 1
always_enabled
default_extension
delete_empty
delete_spaces_at_end
encoding
insert_returns
name_untitled
named_entity
numeric_entity
prompt_rename
prompt_unicode
return_method
tabs_as_spaces
unicode_signature
```
