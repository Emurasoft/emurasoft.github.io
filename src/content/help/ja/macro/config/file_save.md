# FileSave プロパティ (Config オブジェクト)

[FileSave オブジェクト](../file_save_prop/index) を取得します。

### \[JavaScript\]

```javascript
obj = object.FileSave;
```

### \[VBScript\]

```vbscript
Set obj = object.FileSave
```

## 例

### \[JavaScript\]

次の例では、ファイルを保存するたびに、行末の空白を削除するように設定します。

```javascript
cfg = document.Config;
cfg.FileSave.DeleteSpacesAtEnd = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
