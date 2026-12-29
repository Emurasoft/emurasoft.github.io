# Save 方法 (Config 对象)

保存对配置的更改。

### \[JavaScript\]

```javascript
object.Save( [ strName ] );
```

### \[VBScript\]

```vbscript
object.Save [ strName ]
```

## 参数

`strName`

可选。指定要保存的配置名称。如果省略，名称将不会更改。

## 备注

如果不调用此方法，宏结束时更改就会丢失。请将该对象保存在变量中，例如 `cfg = document.Config;`，因为 `document.Config` 每次都会读取已保存的设置。

## 示例

### \[JavaScript\]

下面的示例在当前配置中显示制表符，并保存该配置。

```javascript
cfg = document.Config;
cfg.Mark.ShowTabs = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
