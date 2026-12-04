# DeleteFile メソッド (Shell オブジェクト)

指定するファイルを削除します。

## 

### \[JavaScript\]

```javascript
shell.DeleteFile( strFolder );
```

### \[VBScript\]

```vbscript
shell.DeleteFile strFolder
```

## パラメーター

_strFile_

削除するファイルの名前を指定します。パスの最後の要素にはワイルドカード文字を含めることができます。

## 例

### \[JavaScript\]

```javascript
shell.DeleteFile( "C:\\\\Test\\\\\*.txt" );
```

### \[VBScript\]

```vbscript
shell.DeleteFile "C:\\Test\\\*.txt"
```

## バージョン

EmEditor Professional Version 22.1 以上で利用できます。
