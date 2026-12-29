# PromptInvalid プロパティ (FileProp オブジェクト)

エンコードで使用できない不正な文字がファイルに含まれている場合に、メッセージを表示するかどうかを指定します。構成のプロパティの [\[ファイル\] ページ](../../dlg/properties/file/index) の
\[変換できない不正な文字で警告\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.PromptInvalid;
object.PromptInvalid = b;
```

### \[VBScript\]

```vbscript
b = object.PromptInvalid
object.PromptInvalid = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.File.PromptInvalid = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
