# Interval 属性 (AutoSaveProp 对象)

指定自动保存文档的时间间隔，以分钟为单位。与配置属性中 [**自动保存** 页面](../../dlg/properties/autosave/index) 上的 **分钟** 文本框对应。

### \[JavaScript\]

```javascript
n = object.Interval;
object.Interval = n;
```

### \[VBScript\]

```vbscript
n = object.Interval
object.Interval = n
```

## 参数

`n`

以分钟为单位指定间隔。如果为 0，则每 3 秒保存一次文档。

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.AutoSave.Interval = 10;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
