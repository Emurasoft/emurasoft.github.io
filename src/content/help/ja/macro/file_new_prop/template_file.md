# TemplateFile プロパティ (FileNewProp オブジェクト)

新しいファイルに最初に入力される内容のファイルを指定します。[`UseTemplate`](use_template) プロパティが true の場合にだけ使用されます。[\[新規作成時の詳細\] のダイアログ ボックス](../../dlg/properties/file/new_details/index) の \[テンプレート ファイル\] テキスト ボックスに相当します。

### \[JavaScript\]

```javascript
s = object.TemplateFile;
object.TemplateFile = s;
```

### \[VBScript\]

```vbscript
s = object.TemplateFile
object.TemplateFile = s
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.FileNew.TemplateFile = "C:\\Work\\template.txt";
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
