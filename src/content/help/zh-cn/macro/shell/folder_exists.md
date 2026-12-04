# FolderExists 方法 (Shell 对象)

如果指定文件夹存在则返回 true；如果没有，则为 false。

## 

### \[JavaScript\]

```javascript
b = shell.FolderExists( strFolder );
```

### \[VBScript\]

```vbscript
b = shell.FolderExists( strFolder )
```

## 参数

_strFolder_

要确定其存在的文件夹的名称。

## 示例

### \[JavaScript\]

```javascript
b = shell.FolderExists( "C:\\\\Test\\\\folder" );
```

### \[VBScript\]

```vbscript
b = shell.FolderExists( "C:\\Test\\folder" )
```

## 版本

支持 EmEditor Professional 22.1 或之后的版本。
