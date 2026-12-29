# Encoding プロパティ (FileSaveProp オブジェクト)

ファイルを保存する時のエンコードを指定します。[\[保存時の詳細\] ダイアログ ボックス](../../dlg/properties/file/save_details/index) の
\[エンコード\] ドロップダウン リスト ボックスに相当します。

### \[JavaScript\]

```javascript
n = object.Encoding;
object.Encoding = n;
```

### \[VBScript\]

```vbscript
n = object.Encoding
object.Encoding = n
```

## パラメーター

`n`

[エンコード定数](../const/const_encoding) から選択するか、または Windows オペレーティング システムで使用される任意のコード ページを指定します。エンコードが利用できない場合、エラーが発生します。

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.FileSave.Encoding = eeEncodingUTF8;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
