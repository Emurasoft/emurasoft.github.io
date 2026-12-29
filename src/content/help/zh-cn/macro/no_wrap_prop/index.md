# NoWrapProp 对象

此对象包含配置属性的 [**不换行**页面](../../dlg/properties/no_wrap/index)中的设置。要获取此对象，请使用 [`Config` 对象](../config/index)的 [`NoWrap`](../config/no_wrap) 属性。更改设置后，请调用 [`Save` 方法](../config/save)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`Enabled`](enabled) | 指定是否始终不在行末断开 [`List`](list) 属性中的单词。 |
| [`List`](list) | 检索 [NoWrapList 集合](../no_wrap_list/index)。 |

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

```{toctree}
:hidden:
:maxdepth: 1
enabled
list
```
