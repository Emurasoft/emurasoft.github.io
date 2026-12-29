# NoFullPathIfNotActive プロパティ (FileProp オブジェクト)

ウィンドウがアクティブでない時に、タイトルにファイル名だけを表示するかどうかを指定します。構成のプロパティの [\[ファイル\] ページ](../../dlg/properties/file/index) の \[非アクティブ時フルパスにしない\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.NoFullPathIfNotActive;
object.NoFullPathIfNotActive = b;
```

### \[VBScript\]

```vbscript
b = object.NoFullPathIfNotActive
object.NoFullPathIfNotActive = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.File.NoFullPathIfNotActive = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
