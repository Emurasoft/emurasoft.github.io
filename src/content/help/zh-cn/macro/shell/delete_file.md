# DeleteFile 方法 (Shell 对象)

删除一个或多个指定的文件。

### \[JavaScript\]

```javascript
shell.DeleteFile( strFile );
```

### \[VBScript\]

```vbscript
shell.DeleteFile strFile
```

## 参数

`strFile`

要删除的文件的名称。它可以在最后一个路径组件中包含通配符。

## 备注

删除的项目不会移到回收站。如果删除失败，则会发生错误。

## 示例

### \[JavaScript\]

```javascript
shell.DeleteFile( "C:\\Test\\*.txt" );
```

### \[VBScript\]

```vbscript
shell.DeleteFile "C:\Test\*.txt"
```

## 版本

支持 EmEditor Professional 22.1 或之后的版本。
