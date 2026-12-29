# ReturnMethod プロパティ (FileSaveProp オブジェクト)

ファイルを保存する時の改行コードを指定します。[\[保存時の詳細\] ダイアログ ボックス](../../dlg/properties/file/save_details/index) の \[改行コード\] ドロップダウン リスト ボックスに相当します。

### \[JavaScript\]

```javascript
n = object.ReturnMethod;
object.ReturnMethod = n;
```

### \[VBScript\]

```vbscript
n = object.ReturnMethod
object.ReturnMethod = n
```

## パラメーター

`n`

次の値のいずれかを指定します。

|     |     |
| --- | --- |
| 0 | 変換なし (各行の改行コードをそのまま使用します) |
| 1 | CR+LF |
| 2 | CR のみ |
| 3 | LF のみ |

`n` が上記の値のいずれでもない場合、エラーが発生します。これらの値は、eeCrAndLf、eeCrOnly、eeLfOnly 定数の値とは異なることに注意してください。

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.FileSave.ReturnMethod = 1;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
