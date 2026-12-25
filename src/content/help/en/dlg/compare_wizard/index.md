# Compare Files wizard

This wizard appears when the [**Compare with Options** command](../../cmd/diff/compare_options) is selected. The [**Synchronize Scrolling with Options** command](../../cmd/diff/sync_scroll_options) opens a similar wizard to scroll two documents together without comparing them.

For the steps, see [To Compare Two Documents](../../howto/edit/edit_compare).

## Welcome to Compare Files page

### First document text box, Second document text box

Show the two documents to compare, and which one is older. The two most recently viewed documents are selected. To compare other documents, cancel the wizard, click the tabs of the two documents one after the other, and open the wizard again.

### Make the older file the first document checkbox

Always uses the file with the earlier modified date as the first document.

### Swap first and second documents button

Exchanges the two documents. This button is not available when **Make the older file the first document** is checked.

## Select comparison options page

### Ignore leading spaces checkbox

Ignores spaces before the first non-whitespace character within a line, such as differences in the indent.

### Ignore trailing spaces checkbox

Ignores spaces after the last non-whitespace character within a line.

### Ignore embedded spaces checkbox

Ignores spaces between the first and last non-whitespace characters within a line.

### Ignore case checkbox

Ignores differences between uppercase and lowercase letters.

### Ignore newline characters checkbox

Ignores differences in newline characters, such as CR+LF and LF.

### Ignore comments checkbox

Ignores text marked as a comment by the configuration. This option is not available if one of the documents is very large, for example in Fast View mode.

### Ignore encoding checkbox

Ignores differences in the encodings of the two documents.

### Quality slider

Sets how thoroughly EmEditor looks for matching lines. **Rough (faster)** searches only nearby lines. **Precise (slower)** searches the entire document, up to a certain limit. If a large inserted block is shown as many separate changes, try a more precise setting.

## Select view options page

### Synchronize vertical scrolling checkbox

Scrolls the two documents up and down together.

### Synchronize horizontal scrolling checkbox

Scrolls the two documents left and right together.

### Synchronize cursor positions checkbox

Moves the cursors of the two documents together.

### Switch to no wrap checkbox

Turns off the wrapping of long lines, so that the same lines stay next to each other.

### Split vertically radio button

Displays the two documents side by side in one split window. The [**Copy to Other**](../../cmd/diff/copy_to_other) and [**Copy All to Other**](../../cmd/diff/copy_all_to_other) commands are available only in this view.

### Tile documents vertically radio button

Displays the two documents side by side in two windows.

### Tile documents horizontally radio button

Displays the two documents in two windows, one above the other.

### Don't arrange documents radio button

Leaves the windows as they are.

### Restore window positions when finished checkbox

Returns the windows to their previous positions when the comparison ends.

## Generate a Report? page

### Generate a report checkbox

Saves the result of the comparison to a file. The other options on this page are available only when this is checked.

### Report only different lines checkbox

Leaves the identical lines out of the report.

### Open the report checkbox

Opens the report after it is saved.

### Reset after comparison checkbox

Ends the comparison and returns the documents to the normal mode after the report is saved.

### Use 3-column format checkbox

Writes the report in 3 columns.

### File name text box

Specifies the file name of the report.

### ... button

Click this button to browse for the location of the report.

## Save options? page

### Save options checkbox

Keeps the options of this wizard for the next time.

### Finish button

Starts comparing the documents.
