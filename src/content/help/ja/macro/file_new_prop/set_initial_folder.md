# SetInitialFolder プロパティ (FileNewProp オブジェクト)

新しいファイルを保存する時に、\[名前を付けて保存\] ダイアログ ボックスに [`InitialFolder`](initial_folder) プロパティのフォルダーを表示するかどうかを指定します。[\[新規作成時の詳細\] のダイアログ ボックス](../../dlg/properties/file/new_details/index) の
\[初期フォルダーを設定\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.SetInitialFolder;
object.SetInitialFolder = b;
```

### \[VBScript\]

```vbscript
b = object.SetInitialFolder
object.SetInitialFolder = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.FileNew.SetInitialFolder = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 14.1 以上で利用できます。
