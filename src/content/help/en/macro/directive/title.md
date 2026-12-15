# \#title directive (Script Directives)

Specifies the title string displayed on the toolbar button. This directive must be specified at the first lines of the script above the main code.

Note: To display titles on buttons on the Basic toolbar, the **Display macro titles on the Basic toolbar** check box must be selected on the [**Toolbar Options** page](../../dlg/customize/toolbar_options/index) of the **Customize** dialog box.

```
#title = " _title_"
```

## Parameters

`title`

Specifies the title string displayed on the toolbar button. Only icon would be displayed on the button if an empty string was specified.

## Remarks

To specify a title for each user interface language, write each string followed by its language ID, separated by commas. EmEditor uses the string of the current language, or the English (1033) string if the current language is not listed, or the last string if English is not listed either.

```
#title = "Calculation",1033,"計算",1041
```

## Examples

"Calculation" is displayed on the toolbar button.

```
#title = "calculation"
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
