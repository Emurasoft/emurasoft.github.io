# Load 方法 (Config 对象)

读取配置中已保存的设置，并放弃尚未保存的更改。

### \[JavaScript\]

```javascript
object.Load( [ strName ] );
```

### \[VBScript\]

```vbscript
object.Load [ strName ]
```

## 参数

`strName`

可选。指定要被加载的配置名称。如果指定，此对象的名称会更改为 `strName`。如果省略，名称将不会更改。

## 示例

### \[JavaScript\]

下面的示例重新读取已保存的设置，并取消尚未保存的更改。

```javascript
cfg = document.Config;
cfg.Indent.TabColumns = 2;
cfg.Load();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
