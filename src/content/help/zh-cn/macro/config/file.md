# File 属性 (Config 对象)

检索 [FileProp 对象](../file_prop/index)。

### \[JavaScript\]

```javascript
obj = object.File;
```

### \[VBScript\]

```vbscript
Set obj = object.File
```

## 示例

### \[JavaScript\]

下面的示例让 EmEditor 在打开文件时检测 UTF-8 和其他编码。

```javascript
cfg = document.Config;
cfg.File.DetectUTF8 = true;
cfg.File.DetectAll = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
