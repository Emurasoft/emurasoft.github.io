# Outline page

The **Outline** page allows you to set properties related to Outline.

## Display outline as a guide checkbox

If this is checked, EmEditor displays the outlining as a guide on the left side of the editor. This checkbox is enabled only if the **Toggle outline guide per configuration** checkbox is checked in the [**Outline** page](../../customize/outline/index) of the Customize dialog box.

## Display outline as a custom bar checkbox

If this is checked, EmEditor displays the outlining in a custom bar. This checkbox is enabled only if the **Toggle outline bar per configuration** checkbox is checked in the [**Outline** page](../../customize/outline/index) of the Customize dialog box.

## Max level drop-down list box

Specifies the maximum outlining level to be displayed.

## Initially drop-down list box

Specifies whether outlining should be expanded, collapsed, or expanded/collapsed to the specified level when a file is first opened.

## Type drop-down list box

Determines how outlining is calculated. Select one from the following:

|     |     |
| --- | --- |
| **Number of braces { }** | outlining is calculated by number of braces. This may be useful for many programming languages. |
| **Number of spaces** | Outlining is calculated by number of spaces or tabs at the beginning of each line. This may be useful for general purposes. |
| **Custom** | Outlining is calculated according to the specified settings in the **Find** list box. If this is selected, click the **Add** button next to the **Find** list box to add more than one item to the list. |
| **Number of brackets \[ \]** | Outlining is calculated by number of brackets. This may be useful for some programming languages. |
| **Custom (Specify Begin as Level 1/End as Level 2)** | Outlining is calculated according to the specified settings in the **Find** list box. If this is selected, click the **Add** button next to the **Find** list box to add two items to the list. The first item in the **Find** list box is set as the begin string, and the second item as the end string. The XML configuration uses this as default. |
| **Number of tabs** | Outlining is calculated by number of tabs at the beginning of each line. This may be useful for general purposes. |

## Make comments collapsible checkbox

Specifies whether comments should be collapsible.

## Hide matched strings/replace with regular expressions checkbox

Specifies whether matched strings should be hidden in the custom bar. If the **Regular expressions** checkbox is checked, this option specifies whether matched strings should be replaced with strings specified at the **Replace with**.

## Find list box

Lists the strings to find for the outline levels. If the **Regular expressions** checkbox is unchecked, enter character(s) that a line should begin with. For instance, enter "." to match only the lines beginning with ".". If the **Regular expressions** checkbox is checked, enter a regular expression that should match for the specified level. For instance, enter "^\\d.\*?$" to match only the lines beginning with a number.

## Add button

Adds an item to the list.

## Delete button

Deletes the selected items from the list.

## Up button

Moves the selected item up on the list.

## Down button

Moves the selected item down on the list.

## Select All button

Selects all items in the list.

## Regular expressions checkbox

Specifies whether the string entered in the **Find** list box is treated as a regular expression.

## Replace with text box

Specifies a string to replace with when the **Hide matched strings/replace with regular expressions** checkbox is checked.

## Reset button

Resets to default settings. The [**Reset** dialog box](../reset/index) will be displayed and will allow you to copy from another configuration.
