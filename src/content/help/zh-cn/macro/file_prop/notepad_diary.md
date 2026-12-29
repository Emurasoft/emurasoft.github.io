# NotepadDiary 属性 (FileProp 对象)

指定是否在每次打开以 .LOG 开头的文件时，在末尾添加日期和时间。与配置属性中 [**文件** 页面](../../dlg/properties/file/index) 上的 **创建与记事本兼容的日志文件** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.NotepadDiary;
object.NotepadDiary = b;
```

### \[VBScript\]

```vbscript
b = object.NotepadDiary
object.NotepadDiary = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.File.NotepadDiary = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
