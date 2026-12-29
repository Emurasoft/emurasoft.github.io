# Add 方法 (NoWrapList 集合)

添加不在行末断开的单词。

### \[JavaScript\]

```javascript
list.Add( sName, bEnabled );
```

### \[VBScript\]

```vbscript
list.Add sName, bEnabled
```

## 参数

`sName`

指定要添加的项目的名称。

`bEnabled`

指定是否启用项目。

## 备注

如果已存在同名项目（不区分大小写），此方法会更改该项目是否启用，而不是添加项目。

## 示例

### \[JavaScript\]

下面的示例添加不在行末断开的单词。

```javascript
cfg = document.Config;
cfg.NoWrap.Enabled = true;
cfg.NoWrap.List.Add( "New York", true );
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
