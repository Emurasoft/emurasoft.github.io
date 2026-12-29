# UseTemplate プロパティ (FileNewProp オブジェクト)

新しいファイルに、テンプレート ファイルの内容を最初に入力するかどうかを指定します。[\[新規作成時の詳細\] のダイアログ ボックス](../../dlg/properties/file/new_details/index) の
\[テンプレートを使用\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.UseTemplate;
object.UseTemplate = b;
```

### \[VBScript\]

```vbscript
b = object.UseTemplate
object.UseTemplate = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.FileNew.UseTemplate = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
