# NoWrapProp Object

This object has the settings of the [**No Wrap** page](../../dlg/properties/no_wrap/index) of **Configuration Properties**. To get it, use the [`NoWrap`](../config/no_wrap) property of the [`Config` object](../config/index). After you change the settings, call the [`Save` method](../config/save).

## Properties

| Property | Description |
| --- | --- |
| [`Enabled`](enabled) | Corresponds to the **Enable no-wrap words** check box in the [**No Wrap** page](../../dlg/properties/no_wrap/index) of Configuration Properties. |
| [`List`](list) | Retrieves the [NoWrapList collection](../no_wrap_list/index). |

## Examples

### \[JavaScript\]

The following example adds a word that is not divided at the end of a line.

```javascript
cfg = document.Config;
cfg.NoWrap.Enabled = true;
cfg.NoWrap.List.Add( "New York", true );
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.

```{toctree}
:hidden:
:maxdepth: 1
enabled
list
```
