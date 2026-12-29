# FileNew 属性 (Config 对象)

检索 [FileNewProp 对象](../file_new_prop/index)。

### \[JavaScript\]

```javascript
obj = object.FileNew;
```

### \[VBScript\]

```vbscript
Set obj = object.FileNew
```

## 示例

### \[JavaScript\]

下面的示例将新文件的编码设置为 UTF-8。

```javascript
cfg = document.Config;
cfg.FileNew.Encoding = eeEncodingUTF8;
cfg.FileNew.UnicodeSignature = false;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
