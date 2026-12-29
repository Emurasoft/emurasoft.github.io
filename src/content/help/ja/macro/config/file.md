# File プロパティ (Config オブジェクト)

[FileProp オブジェクト](../file_prop/index) を取得します。

### \[JavaScript\]

```javascript
obj = object.File;
```

### \[VBScript\]

```vbscript
Set obj = object.File
```

## 例

### \[JavaScript\]

次の例では、ファイルを開く時に UTF-8 などのエンコードを自動的に検出するように設定します。

```javascript
cfg = document.Config;
cfg.File.DetectUTF8 = true;
cfg.File.DetectAll = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
