# FileNewProp オブジェクト

このオブジェクトには、構成のプロパティの [\[新規作成時の詳細\] ダイアログ ボックス](../../dlg/properties/file/new_details/index) の設定が含まれています。取得するには、[`Config` オブジェクト](../config/index)の [`FileNew`](../config/file_new) プロパティを使用します。設定を変更した後は、[`Save` メソッド](../config/save)を呼び出してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`Encoding`](encoding) | [\[新規作成時の詳細\] のダイアログ ボックス](../../dlg/properties/file/new_details/index) の \[エンコード\] ドロップダウン リスト ボックスに相当します。 |
| [`InitialFolder`](initial_folder) | [\[新規作成時の詳細\] のダイアログ ボックス](../../dlg/properties/file/new_details/index) の \[初期フォルダー\] テキスト ボックスに相当します。 |
| [`ReturnMethod`](return_method) | [\[新規作成時の詳細\] のダイアログ ボックス](../../dlg/properties/file/new_details/index) の \[改行コード\] ドロップダウン リスト ボックスに相当します。 |
| [`SetInitialFolder`](set_initial_folder) | [\[新規作成時の詳細\] のダイアログ ボックス](../../dlg/properties/file/new_details/index) の \[初期フォルダーを設定\] チェック ボックスに相当します。 |
| [`TemplateFile`](template_file) | [\[新規作成時の詳細\] のダイアログ ボックス](../../dlg/properties/file/new_details/index) の \[テンプレート ファイル\] テキスト ボックスに相当します。 |
| [`UnicodeSignature`](unicode_signature) | [\[新規作成時の詳細\] のダイアログ ボックス](../../dlg/properties/file/new_details/index) の \[Unicodeサイン(BOM)を付ける\] チェック ボックスに相当します。 |
| [`UseTemplate`](use_template) | [\[新規作成時の詳細\] のダイアログ ボックス](../../dlg/properties/file/new_details/index) の \[テンプレートを使用\] チェック ボックスに相当します。 |

## 例

### \[JavaScript\]

次の例では、新しいファイルのエンコードを UTF-8 に設定します。

```javascript
cfg = document.Config;
cfg.FileNew.Encoding = eeEncodingUTF8;
cfg.FileNew.UnicodeSignature = false;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。

```{toctree}
:hidden:
:maxdepth: 1
encoding
initial_folder
return_method
set_initial_folder
template_file
unicode_signature
use_template
```
