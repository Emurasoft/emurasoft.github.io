# DefaultExtension プロパティ (FileSaveProp オブジェクト)

\[名前を付けて保存\] ダイアログ ボックスで拡張子を入力しなかった場合に、追加する拡張子を指定します。構成のプロパティの [\[ファイル\] ページ](../../dlg/properties/file/index) の \[既定の拡張子\] テキスト ボックスに相当します。

### \[JavaScript\]

```javascript
s = object.DefaultExtension;
object.DefaultExtension = s;
```

### \[VBScript\]

```vbscript
s = object.DefaultExtension
object.DefaultExtension = s
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.FileSave.DefaultExtension = "txt";
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
