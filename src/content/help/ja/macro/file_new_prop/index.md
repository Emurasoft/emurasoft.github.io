# FileNewProp オブジェクト

このオブジェクトには、構成のプロパティの [\[新規作成時の詳細\] ダイアログ ボックス](../../dlg/properties/file/new_details/index) の設定が含まれています。取得するには、[`Config` オブジェクト](../config/index)の [`FileNew`](../config/file_new) プロパティを使用します。設定を変更した後は、[`Save` メソッド](../config/save)を呼び出してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`Encoding`](encoding) | 新しいファイルのエンコードを指定します。 |
| [`InitialFolder`](initial_folder) | 新しいファイルを保存する時に、\[名前を付けて保存\] ダイアログ ボックスに表示するフォルダーを指定します。[`SetInitialFolder`](set_initial_folder) プロパティが true の場合にだけ使用されます。 |
| [`ReturnMethod`](return_method) | 新しいファイルの改行コードを指定します。 |
| [`SetInitialFolder`](set_initial_folder) | 新しいファイルを保存する時に、\[名前を付けて保存\] ダイアログ ボックスに [`InitialFolder`](initial_folder) プロパティのフォルダーを表示するかどうかを指定します。 |
| [`TemplateFile`](template_file) | 新しいファイルに最初に入力される内容のファイルを指定します。[`UseTemplate`](use_template) プロパティが true の場合にだけ使用されます。 |
| [`UnicodeSignature`](unicode_signature) | UTF-8 または UTF-16 の新しいファイルに、Unicode サイン (BOM) を付けるかどうかを指定します。 |
| [`UseTemplate`](use_template) | 新しいファイルに、テンプレート ファイルの内容を最初に入力するかどうかを指定します。 |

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
