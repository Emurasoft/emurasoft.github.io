# DeleteFolder メソッド (Shell オブジェクト)

指定するフォルダーとその中身を削除します。指定したフォルダーが空でなくても削除されます。

### \[JavaScript\]

```javascript
shell.DeleteFolder( strFolder );
```

### \[VBScript\]

```vbscript
shell.DeleteFolder strFolder
```

## パラメーター

`strFolder`

削除するフォルダーの名前を指定します。パスの最後の要素にはワイルドカード文字を含めることができます。

## 解説

削除された項目はごみ箱に移動されません。削除に失敗した場合は、エラーが発生します。

## 例

### \[JavaScript\]

```javascript
shell.DeleteFolder( "C:\\Test\\folder" );
```

### \[VBScript\]

```vbscript
shell.DeleteFolder "C:\Test\folder"
```

## バージョン

EmEditor Professional Version 22.1 以上で利用できます。
