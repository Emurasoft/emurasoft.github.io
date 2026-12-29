# InitialFolder プロパティ (FileNewProp オブジェクト)

新しいファイルを保存する時に、\[名前を付けて保存\] ダイアログ ボックスに表示するフォルダーを指定します。[`SetInitialFolder`](set_initial_folder) プロパティが true の場合にだけ使用されます。[\[新規作成時の詳細\] のダイアログ ボックス](../../dlg/properties/file/new_details/index) の \[初期フォルダー\] テキスト ボックスに相当します。

### \[JavaScript\]

```javascript
s = object.InitialFolder;
object.InitialFolder = s;
```

### \[VBScript\]

```vbscript
s = object.InitialFolder
object.InitialFolder = s
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.FileNew.InitialFolder = "C:\\Work";
cfg.Save();
```

## バージョン

EmEditor Professional Version 14.1 以上で利用できます。
