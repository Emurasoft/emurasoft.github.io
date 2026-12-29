# SaveToFolder プロパティ (AutoSaveProp オブジェクト)

自動保存する時に、元のファイルを置き換えずに、自動保存フォルダーに保存するかどうかを指定します。無題の文書は、このプロパティが true の場合にだけ保存されます。構成のプロパティの [\[自動保存\] ページ](../../dlg/properties/autosave/index) の
\[自動保存フォルダーに保存\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.SaveToFolder;
object.SaveToFolder = b;
```

### \[VBScript\]

```vbscript
b = object.SaveToFolder
object.SaveToFolder = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.AutoSave.SaveToFolder = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
