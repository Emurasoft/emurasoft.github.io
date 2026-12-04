# FolderExists メソッド (Shell オブジェクト)

指定するフォルダーが存在すれば true を、存在しなければ false を返します。

## 

### \[JavaScript\]

```javascript
shell.FolderExists( strFolder );
```

### \[VBScript\]

```vbscript
shell.FolderExists strFolder
```

## パラメーター

_strFolder_

存在するかどうかを調べるフォルダーの名前を指定します。

## 例

### \[JavaScript\]

```javascript
b = shell.FolderExists( "C:\\\\Test\\\\folder" );
```

### \[VBScript\]

```vbscript
b = shell.FolderExists( "C:\\Test\\folder" )
```

## バージョン

EmEditor Professional Version 22.1 以上で利用できます。
