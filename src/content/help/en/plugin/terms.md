# Terms in the Plug-in Reference

This page explains words that the Plug-in Reference uses often. The general [Glossary](../glossary/index) has more words. {{win}}

## Windows and Documents

| Term | Meaning |
| --- | --- |
| Frame, frame window | The whole window of EmEditor with its title bar, menu, toolbars, and tabs. `m_hWnd` in the [framework](framework/index). |
| View, view window | The window that shows the text of the document. `hwndView` in the functions of your plug-in. A split window has several views. |
| Document | The text that is open in a tab, with its file name, encoding, and other properties. |
| Document handle (`HEEDOC`) | A value that names a document until it is closed. |
| Document index | The position of a document in the frame. The first one is 0. It changes when the user moves or closes tabs. |
| Active document | The document that the user sees and types into. Functions without "Doc" in their names use it. |
| Configuration | A group of settings with a name, such as Text or HTML. Each document uses one configuration. |
| Custom bar | A window of a plug-in at a side of the frame. See [Custom Bar (Tutorial)](tutorial/custom_bar). |

## Positions in the Text

| Term | Meaning |
| --- | --- |
| Cursor, caret | The place where typed characters appear. The names of the functions use "Caret". |
| Anchor | The end of the selection where the user began to select. The cursor is at the other end. |
| Logical coordinates | The line and the character in the file. Lines end only at newlines. Most plug-ins need these, with `POS_LOGICAL_W`. |
| Display coordinates | The line and the column on the screen. A wrapped line counts as several lines, and a tab is as wide as it is displayed. `POS_VIEW`. |
| Device coordinates | Pixels in the view window. |
| Serial position | One number: how many characters are before the position in the document. |
| Column | In CSV mode, a column of the table. Otherwise, the horizontal position in display coordinates. |

See [Positions in the Text (Tutorial)](tutorial/positions).

## Parts of the Interface

| Term | Meaning |
| --- | --- |
| Message | A request to EmEditor (`EE_...`) or from EmEditor to the plug-in (`EP_...`), sent with a window handle and two parameters. |
| Inline function | A C++ function in `plugin.h` that sends a message for you. The names begin with `Editor_`. |
| Event | A notice from EmEditor that something happened, for example that the text was changed (`EVENT_CHANGE`). |
| Exported function | A function of your DLL that EmEditor calls. See [Functions to Export](exports/index). |
| Framework | The file `etlframe.h`. It contains the exported functions, and calls the functions of your class. |
| Command ID | The number of a command of EmEditor (`EEID_...`) or of your plug-in. |
| Flag | A value that is combined with others with a bitwise OR. |
| Structure size (`cbSize`) | The first member of many structures. It tells EmEditor which version of the structure you use. |

## Modes

| Term | Meaning |
| --- | --- |
| CSV mode | The document is displayed as a table. Functions for cells and columns work only here. |
| Fast View mode | A mode for very large files. EmEditor reads only the part of the file that it needs. Some functions are not available. |
| Disk-based mode | EmEditor stores a large document in temporary files instead of the memory. |
| Read-only | The user cannot change the text of the document. |

## See Also

- [Your First Plug-in (Tutorial)](tutorial/first_plugin)
- [Find the Right Function](tutorial/find_function)
- [Glossary](../glossary/index)
