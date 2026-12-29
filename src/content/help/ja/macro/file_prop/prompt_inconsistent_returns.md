# PromptInconsistentReturns プロパティ (FileProp オブジェクト)

ファイルに異なる種類の改行コードが含まれている場合に、メッセージを表示するかどうかを指定します。構成のプロパティの [\[ファイル\] ページ](../../dlg/properties/file/index) の
\[改行コードが不統一ファイルで警告\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.PromptInconsistentReturns;
object.PromptInconsistentReturns = b;
```

### \[VBScript\]

```vbscript
b = object.PromptInconsistentReturns
object.PromptInconsistentReturns = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.File.PromptInconsistentReturns = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
