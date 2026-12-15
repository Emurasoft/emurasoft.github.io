# CreateFolder 方法 (Shell 对象)

创建一个文件夹。

### \[JavaScript\]

```javascript
shell.CreateFolder( strFolder );
```

### \[VBScript\]

```vbscript
shell.CreateFolder strFolder
```

## 参数

`strFolder`

指定要创建的文件夹。

## 备注

只会创建路径中的最后一个文件夹；其父文件夹必须存在。如果文件夹已存在，则会发生错误。

## 示例

### \[JavaScript\]

```javascript
shell.CreateFolder( "C:\\Test" );
```

### \[VBScript\]

```vbscript
shell.CreateFolder "C:\Test"
```

## 版本

支持 EmEditor Professional 22.1 或之后的版本。
