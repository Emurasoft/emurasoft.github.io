# ReturnMethod プロパティ (FileNewProp オブジェクト)

新しいファイルの改行コードを指定します。[\[新規作成時の詳細\] のダイアログ ボックス](../../dlg/properties/file/new_details/index) の
\[改行コード\] ドロップダウン リスト ボックスに相当します。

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
| eeCrAndLf | CR+LF |
| eeCrOnly | CR のみ |
| eeLfOnly | LF のみ |

`n` が上記の値のいずれでもない場合、エラーが発生します。

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.FileNew.ReturnMethod = eeLfOnly;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
