# FileExists メソッド (Shell オブジェクト)

指定するファイルが存在すれば true を、存在しなければ false を返します。

### \[JavaScript\]

```javascript
b = shell.FileExists( strFile );
```

### \[VBScript\]

```vbscript
b = shell.FileExists( strFile )
```

## パラメーター

`strFile`

存在するかどうかを調べるファイルの名前を指定します。

## 例

### \[JavaScript\]

```javascript
b = shell.FileExists( "C:\\Test\\file.txt" );
```

### \[VBScript\]

```vbscript
b = shell.FileExists( "C:\Test\file.txt" )
```

## バージョン

EmEditor Professional Version 22.1 以上で利用できます。
