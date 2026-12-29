# Config Object

This object has all the settings of a configuration. To get the configuration of the current document, use `document.Config`. To get another one, use the [`Configs` collection](../configs/index). See also [Read and Change Settings (Tutorial)](../tutorial/tutorial_settings). For a list of all settings, see [All Settings of a Configuration](settings_list).

## Properties

| Property | Description |
| --- | --- |
| [`AutoSave`](auto_save) | Retrieves the [AutoSaveProp object](../auto_save_prop/index). |
| [`Backup`](backup) | Retrieves the [BackupProp object](../backup_prop/index). |
| [`Display`](display) | Retrieves the [DisplayProp object](../display_prop/index). |
| [`File`](file) | Retrieves the [FileProp object](../file_prop/index). |
| [`FileNew`](file_new) | Retrieves the [FileNewProp object](../file_new_prop/index). |
| [`FileSave`](file_save) | Retrieves the [FileSaveProp object](../file_save_prop/index). |
| [`Font`](font) | Retrieves the [FontProp object](../font_prop/index). |
| [`General`](general) | Retrieves the [GeneralProp object](../general_prop/index). |
| [`Highlight`](highlight) | Retrieves the [HighlightProp object](../highlight_prop/index). |
| [`Indent`](indent) | Retrieves the [IndentProp object](../indent_prop/index). |
| [`Keyboard`](keyboard) | Retrieves the [KeyboardProp object](../keyboard_prop/index). |
| [`LanguageServer`](language_server) | Retrieves the [LanguageServerProp object](../language_server_prop/index). |
| [`Link`](link) | Retrieves the [LinkProp object](../link_prop/index). |
| [`Mark`](mark) | Retrieves the [MarkProp object](../mark_prop/index). |
| [`Name`](name) | Retrieves the name for the current configuration object. |
| [`NoWrap`](no_wrap) | Retrieves the [NoWrapProp object](../no_wrap_prop/index). |
| [`Print`](print) | Retrieves the [PrintProp object](../print_prop/index). |
| [`Scroll`](scroll) | Retrieves the [ScrollProp object](../scroll_prop/index). |
| [`Spell`](spell) | Retrieves the [SpellProp object](../spell_prop/index). |
| [`Wrap`](wrap) | Retrieves the [WrapProp object](../wrap_prop/index). |

## Methods

| Method | Description |
| --- | --- |
| [`Load`](load) | Reads the saved settings of a configuration, and discards the changes that were not saved. |
| [`Reset`](reset) | Returns all the settings of the configuration to the default values. |
| [`Save`](save) | Saves the changes of the configuration. |

## Examples

### \[JavaScript\]

The following example displays the name and the tab size of the current configuration.

```javascript
cfg = document.Config;
alert( cfg.Name + ": " + cfg.Indent.TabColumns );
```

## Version

Supported on EmEditor Professional Version 7.00 or later.

```{toctree}
:hidden:
:maxdepth: 1
auto_save
backup
display
file
file_new
file_save
font
general
highlight
indent
keyboard
link
language_server
load
mark
name
no_wrap
print
reset
save
scroll
settings_list
spell
wrap
```
