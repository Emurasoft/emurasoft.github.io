# NoFullPathIfNotActive 属性 (FileProp 对象)

指定是否在窗口处于非活动状态时，只在标题中显示文件名。与配置属性中 [**文件** 页面](../../dlg/properties/file/index) 上的 **失去焦点时不显示完整路径** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.NoFullPathIfNotActive;
object.NoFullPathIfNotActive = b;
```

### \[VBScript\]

```vbscript
b = object.NoFullPathIfNotActive
object.NoFullPathIfNotActive = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.File.NoFullPathIfNotActive = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
