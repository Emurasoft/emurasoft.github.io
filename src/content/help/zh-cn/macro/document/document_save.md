# Save 方法 (Document 对象)

保存文档。

### \[JavaScript\]

```javascript
document.Save( [ strName ] );
```

### \[VBScript\]

```vbscript
document.Save [ strName ]
```

## 参数

`strName`

可选项。指定要保存的文件的完整路径名称。如果被省略，会显示 **另存为** 对话框。

## 示例

### \[JavaScript\]

下面的示例将文档保存为指定的文件。

```javascript
document.Save( "C:\\Test\\file.txt" );
```

## 版本

支持 EmEditor 4.00 或之后的版本。
