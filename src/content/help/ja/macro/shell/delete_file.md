# DeleteFile メソッド (Shell オブジェクト)

指定するファイルを削除します。

### \[JavaScript\]

```javascript
shell.DeleteFile( strFile );
```

### \[VBScript\]

```vbscript
shell.DeleteFile strFile
```

## パラメーター

`strFile`

削除するファイルの名前を指定します。パスの最後の要素にはワイルドカード文字を含めることができます。

## 解説

削除された項目はごみ箱に移動されません。削除に失敗した場合は、エラーが発生します。

## 例

### \[JavaScript\]

```javascript
shell.DeleteFile( "C:\\Test\\*.txt" );
```

### \[VBScript\]

```vbscript
shell.DeleteFile "C:\Test\*.txt"
```

## バージョン

EmEditor Professional Version 22.1 以上で利用できます。
