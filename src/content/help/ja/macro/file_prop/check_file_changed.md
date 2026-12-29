# CheckFileChanged プロパティ (FileProp オブジェクト)

開いているファイルがほかのプログラムによって変更された時の動作を指定します。構成のプロパティの [\[ファイル\] ページ](../../dlg/properties/file/index) の \[外部で変更された時\] ドロップダウン リスト ボックスに相当します。

### \[JavaScript\]

```javascript
n = object.CheckFileChanged;
object.CheckFileChanged = n;
```

### \[VBScript\]

```vbscript
n = object.CheckFileChanged
object.CheckFileChanged = n
```

## パラメーター

`n`

次の値のいずれかを指定します。

|     |     |
| --- | --- |
| 0 | \[何もしない\] |
| 1 | \[読み直すかどうか選択する\] |
| 2 | \[更新していなければ常に読み直す\] |
| 3 | \[外部から書き込みを禁止する\] |

`n` が上記の値のいずれでもない場合、エラーが発生します。

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.File.CheckFileChanged = 2;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
