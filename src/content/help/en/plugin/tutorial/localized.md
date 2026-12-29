# Texts in Several Languages (Tutorial)

EmEditor can show its menus in many languages, and a plug-in can do the same. The texts are in small DLL files, one for each language. {{win}}

## Folders

EmEditor uses the number of the language as the name of the folder, for example 1033 for English and 1041 for Japanese:

```
MyPlugin.dll
mui\1033\MyPlugin_loc.dll
mui\1041\MyPlugin_loc.dll
```

The name of the file must be the name of your plug-in with `_loc.dll`. If there is no folder for the language of EmEditor, the framework uses English.

## Resource DLL

For each language, make a project that contains only the resource file with the texts and the dialog boxes. Set **Linker > Advanced > No Entry Point** to **Yes (/NOENTRY)**. All languages must use the same numbers, so use one `resource.h` for all projects. The pictures stay in the plug-in itself.

## Plug-in

Change this constant in the class:

```cpp
		_USE_LOC_DLL = LOC_USE_LOC_DLL,
```

Read the texts with the function `EEGetLocaleInstanceHandle`:

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[200];
	LoadStringW( EEGetLocaleInstanceHandle(), IDS_HELLO, sz, _countof( sz ) );
	Editor_InsertW( hwndView, sz );
}
```

Use the same handle for dialog boxes, as in [Dialog Box for the Properties (Tutorial)](dialog). Names, menu texts, and tooltips are read from the DLL of the language automatically. Keep the strings for `_IDS_NAME` and `_IDS_VER` in the plug-in itself as well: the **Customize Plug-ins** dialog box reads them from there while the plug-in is turned off. The string for `_IDS_STATUS` can have at most 79 characters here, with both parts and the `\n`. The rest is cut.

## When the User Changes the Language

EmEditor sends `EVENT_UI_CHANGED` with `UI_CHANGED_LANGUAGE`. The framework loads the new DLL before it calls your `OnEvents`. If a bar is open, change its texts there.

## See Also

- [Name, Icon, and Menu Text (Tutorial)](appearance)
- [Events](../event/index)
- [Customize Language command](../../cmd/tools/customize_lang)
