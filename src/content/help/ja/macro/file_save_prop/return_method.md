# ReturnMethod プロパティ (FileSaveProp オブジェクト)

[\[保存時の詳細\] ダイアログ ボックス](../../dlg/properties/file/save_details/index) の \[改行コード\] ドロップダウン リスト ボックスに相当します。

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

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
