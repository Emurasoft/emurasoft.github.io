# NotepadDiary プロパティ (FileProp オブジェクト)

.LOG で始まるファイルを開くたびに、末尾に日付と時刻を追加するかどうかを指定します。構成のプロパティの [\[ファイル\] ページ](../../dlg/properties/file/index) の
\[メモ帳互換の日誌作成\] チェック ボックス に相当します。

### \[JavaScript\]

```javascript
b = object.NotepadDiary;
object.NotepadDiary = b;
```

### \[VBScript\]

```vbscript
b = object.NotepadDiary
object.NotepadDiary = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.File.NotepadDiary = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
