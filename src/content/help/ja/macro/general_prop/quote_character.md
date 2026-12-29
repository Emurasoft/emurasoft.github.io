# QuoteCharacter プロパティ (GeneralProp オブジェクト)

引用行の先頭の文字を指定します。[\[引用付きコピー\] コマンド](../../cmd/edit/edit_copy_prefix)でも、この文字が使用されます。構成のプロパティの [\[基本\] ページ](../../dlg/properties/general/index) の \[引用マーク\] テキスト ボックス相当します。

### \[JavaScript\]

```javascript
str = object.QuoteCharacter;
object.QuoteCharacter = str;
```

### \[VBScript\]

```vbscript
str = object.QuoteCharacter
object.QuoteCharacter = str
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.General.QuoteCharacter = ">";
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
