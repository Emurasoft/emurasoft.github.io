# GetFileAttributes 方法 (Shell 对象)

返回指定文件或文件夹的属性。

### \[JavaScript\]

```javascript
nAttr = shell.GetFileAttributes( strFile );
```

### \[VBScript\]

```vbscript
nAttr = shell.GetFileAttributes( strFile )
```

## 参数

`strFile`

用于检索属性的文件或文件夹的完整路径和名称。

## 示例

### \[JavaScript\]

```javascript
nAttr = shell.GetFileAttributes( "C:\\Test\\file.txt" );
```

### \[VBScript\]

```vbscript
nAttr = shell.GetFileAttributes( "C:\Test\file.txt" )
```

## 返回值

返回以下值的组合。

|     |     |
| --- | --- |
| 值 | 描述 |
| 1 | 只读 |
| 2 | 隐藏 |
| 4 | 系统 |
| 16 | 目录 |
| 32 | 存档 |
| 128 | 正常 (未设置其他属性) |
| 256 | 临时 |
| 512 | 稀疏文件 |
| 1024 | 重分析点 |
| 2048 | 已压缩 |
| 4096 | 脱机 |
| 8192 | 不编制内容索引 |
| 16384 | 已加密 |

如果文件或文件夹不存在，则会发生错误。

## 版本

支持 EmEditor Professional 22.1 或之后的版本。
