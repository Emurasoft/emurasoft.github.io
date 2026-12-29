# Name, Icon, and Menu Text (Tutorial)

The constants in the `enum` of your class tell EmEditor how the plug-in looks. [CETLFrame Member Variables](../member_variables/index) has the full list. {{win}}

## Texts

The texts are strings in the resource file. You can use one string for all of them, or a string for each place:

| Constant | Where the text appears |
| --- | --- |
| `_IDS_NAME` | In the list of the **Customize Plug-ins** dialog box |
| `_IDS_MENU` | On the **Plug-ins** menu |
| `_IDS_STATUS` | On the status bar, and in the tooltip of the toolbar button |
| `_IDS_VER` | The version in the **Customize Plug-ins** dialog box |

The string for `_IDS_STATUS` can have two parts with `\n` between them. The first part is for the status bar, and the second part is for the tooltip:

```
STRINGTABLE
BEGIN
	IDS_NAME     "Word Marker"
	IDS_MENU     "&Mark Words"
	IDS_STATUS   "Marks the words of a list in the text.\nMark Words"
	IDS_VERSION  "1.2"
END
```

The `&` in the menu text underlines the next letter. A user can press this letter to select the command.

## Icons

The constants that begin with `_IDB_` are pictures for the toolbar. There are pictures of 16 x 16 pixels and of 24 x 24 pixels, and for the normal, the highlighted, and the disabled state. All of them can use the same picture, as in [Your First Plug-in (Tutorial)](first_plugin). The color of `_MASK_TRUE_COLOR` is transparent.

If a picture does not appear, save it again with Paint as a 24-bit bitmap.

## Check Mark

A plug-in that is turned on and off, such as one with a bar, can show its state. Set `*pbChecked` in `QueryStatus`. If `QueryStatus` returns FALSE, the plug-in is grayed out:

```cpp
BOOL CMyFrame::QueryStatus( HWND hwndView, LPBOOL pbChecked )
{
	*pbChecked = FALSE;
	return Editor_GetSelTypeEx( hwndView, 0 ) != SEL_TYPE_NONE;   // enabled only if text is selected
}
```

EmEditor calls this function often, so it must be fast. If the state changes for a reason that EmEditor does not know, call [`Editor_UpdateToolbar`](../macro/editor_updatetoolbar).

## See Also

- [Texts in Several Languages (Tutorial)](localized)
- [Functions to Export](../exports/index)
