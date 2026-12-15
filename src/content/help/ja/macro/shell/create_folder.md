# CreateFolder メソッド (Shell オブジェクト)

フォルダーを作成します。

### \[JavaScript\]

```javascript
shell.CreateFolder( strFolder );
```

### \[VBScript\]

```vbscript
shell.CreateFolder strFolder
```

## パラメーター

`strFolder`

作成するフォルダーを指定します。

## 解説

パスの最後のフォルダーだけが作成されます。その親フォルダーは存在している必要があります。フォルダーが既に存在する場合は、エラーが発生します。

## 例

### \[JavaScript\]

```javascript
shell.CreateFolder( "C:\\Test" );
```

### \[VBScript\]

```vbscript
shell.CreateFolder "C:\Test"
```

## バージョン

EmEditor Professional Version 22.1 以上で利用できます。
