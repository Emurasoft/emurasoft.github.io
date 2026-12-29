# FileSaveProp オブジェクト

このオブジェクトには、構成のプロパティの [\[保存時の詳細\] ダイアログ ボックス](../../dlg/properties/file/save_details/index) の設定が含まれています。取得するには、[`Config` オブジェクト](../config/index)の [`FileSave`](../config/file_save) プロパティを使用します。設定を変更した後は、[`Save` メソッド](../config/save)を呼び出してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`AlwaysEnabled`](always_enabled) | 文書が変更されていない場合でも、\[上書き保存\] コマンドを使用できるようにするかどうかを指定します。 |
| [`DefaultExtension`](default_extension) | \[名前を付けて保存\] ダイアログ ボックスで拡張子を入力しなかった場合に、追加する拡張子を指定します。 |
| [`DeleteEmpty`](delete_empty) | 空の文書を保存した時に、ファイルを削除するかどうかを指定します。 |
| [`DeleteSpacesAtEnd`](delete_spaces_at_end) | ファイルを保存するたびに、行末の空白を削除するかどうかを指定します。 |
| [`Encoding`](encoding) | ファイルを保存する時のエンコードを指定します。 |
| [`InsertReturns`](insert_returns) | ファイルを保存する時に、行の折り返し位置に改行コードを挿入するかどうかを指定します。 |
| [`NamedEntity`](named_entity) | エンコードにない文字を、\&copy; のような HTML の名前で保存するかどうかを指定します。 |
| [`NameUntitled`](name_untitled) | 無題の文書の最初の行をファイル名として使用するかどうかを指定します。 |
| [`NumericEntity`](numeric_entity) | エンコードにない文字を、\&\#10070; のような番号で保存するかどうかを指定します。 |
| [`PromptRename`](prompt_rename) | ファイルの名前を変更する時に、以前のファイルを削除する前にメッセージを表示するかどうかを指定します。 |
| [`PromptUnicode`](prompt_unicode) | エンコードにない文字が文書に含まれている場合に、メッセージを表示するかどうかを指定します。 |
| [`ReturnMethod`](return_method) | ファイルを保存する時の改行コードを指定します。 |
| [`TabsAsSpaces`](tabs_as_spaces) | ファイルを保存する時に、タブを空白に変換するかどうかを指定します。 |
| [`UnicodeSignature`](unicode_signature) | UTF-8 または UTF-16 でファイルを保存する時に、Unicode サイン (BOM) を付けるかどうかを指定します。 |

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
