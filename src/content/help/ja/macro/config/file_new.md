# FileNew プロパティ (Config オブジェクト)

[FileNewProp オブジェクト](../file_new_prop/index) を取得します。

### \[JavaScript\]

```javascript
obj = object.FileNew;
```

### \[VBScript\]

```vbscript
Set obj = object.FileNew
```

## 例

### \[JavaScript\]

次の例では、新しいファイルのエンコードを UTF-8 に設定します。

```javascript
cfg = document.Config;
cfg.FileNew.Encoding = eeEncodingUTF8;
cfg.FileNew.UnicodeSignature = false;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
