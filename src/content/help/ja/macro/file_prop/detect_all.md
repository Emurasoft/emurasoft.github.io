# DetectAll プロパティ (FileProp オブジェクト)

ファイルを開く時に、使用できるすべてのエンコードの中からエンコードを推測するかどうかを指定します。特に小さいファイルでは、正しく推測できない場合があります。構成のプロパティの [\[ファイル\] タブ](../../dlg/properties/file/index) の
\[すべて自動検出\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.DetectAll;
object.DetectAll = b;
```

### \[VBScript\]

```vbscript
b = object.DetectAll
object.DetectAll = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.File.DetectAll = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
