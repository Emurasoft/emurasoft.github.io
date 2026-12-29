# Folder プロパティ (AutoSaveProp オブジェクト)

自動保存したファイルの保存先フォルダーを指定します。[`SaveToFolder`](save_to_folder) プロパティが true の場合にだけ使用されます。構成のプロパティの [\[自動保存\] ページ](../../dlg/properties/autosave/index) の
\[自動保存フォルダー\] テキスト ボックスに相当します。

### \[JavaScript\]

```javascript
s = object.Folder;
object.Folder = s;
```

### \[VBScript\]

```vbscript
s = object.Folder
object.Folder = s
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.AutoSave.Folder = "C:\\AutoSave";
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
