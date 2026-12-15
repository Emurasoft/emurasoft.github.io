# \#tooltip directive (Script Directives)

Specifies the tooltip string displayed when a mouse is placed on the toolbar button. This directive must be specified at the first lines of the script above the main code.

```
#tooltip = " _tooltip_"
```

## Parameters

`tooltip`

Specifies the tooltip string displayed when a mouse is placed on the toolbar button. The tooltip would not be displayed if an empty string was specified.

## Remarks

To specify a tooltip for each user interface language, write each string followed by its language ID, separated by commas. EmEditor uses the string of the current language, or the English (1033) string if the current language is not listed, or the last string if English is not listed either.

```
#tooltip = "Calculation",1033,"計算",1041
```

## Examples

Configure the tooltip as "calculation".

```
#tooltip = "Calculation"
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
