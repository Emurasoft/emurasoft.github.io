# Reset 方法 (Config 对象)

将配置的所有设置恢复为默认值。

### \[JavaScript\]

```javascript
object.Reset( [ strName ] );
```

### \[VBScript\]

```vbscript
object.Reset [ strName ]
```

## 参数

`strName`

可选。指定要重设的默认配置名称。如果省略，默认配置的当前名称会被使用。如果名称不是默认配置之一，会出现错误。

## 备注

此方法仅重设此对象的设置。要应用这些设置，请调用 [Save](save) 方法。

## 示例

### \[JavaScript\]

下面的示例在询问之后重置当前配置。

```javascript
cfg = document.Config;
if( confirm( "Reset the configuration " + cfg.Name + "?" ) ) {
	cfg.Reset();
	cfg.Save();
}
```

## 版本

支持 EmEditor 7.00 或之后的版本。
