# Config 物件

此物件包含組態的所有設定。若要取得目前文件的組態，請使用 `document.Config`。若要取得其他組態，請使用 [`Configs` 集合](../configs/index)。另請參閱[讀取和變更設定 (教學)](../tutorial/tutorial_settings)。如需所有設定的清單，請參閱[組態的所有設定](settings_list)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`AutoSave`](auto_save) | 檢索 [AutoSaveProp 物件](../auto_save_prop/index)。 |
| [`Backup`](backup) | 檢索 [BackupProp 物件](../backup_prop/index)。 |
| [`Display`](display) | 檢索 [DisplayProp 物件](../display_prop/index)。 |
| [`File`](file) | 檢索 [FileProp 物件](../file_prop/index)。 |
| [`FileNew`](file_new) | 檢索 [FileNewProp 物件](../file_new_prop/index)。 |
| [`FileSave`](file_save) | 檢索 [FileSaveProp 物件](../file_save_prop/index)。 |
| [`Font`](font) | 檢索 [FontProp 物件](../font_prop/index)。 |
| [`General`](general) | 檢索 [GeneralProp 物件](../general_prop/index)。 |
| [`Highlight`](highlight) | 檢索 [HighlightProp 物件](../highlight_prop/index)。 |
| [`Indent`](indent) | 檢索 [IndentProp 物件](../indent_prop/index)。 |
| [`Keyboard`](keyboard) | 檢索 [KeyboardProp 物件](../keyboard_prop/index)。 |
| [`LanguageServer`](language_server) | 檢索 [LanguageServerProp 物件](../language_server_prop/index)。 |
| [`Link`](link) | 檢索 [LinkProp 物件](../link_prop/index)。 |
| [`Mark`](mark) | 檢索 [MarkProp 物件](../mark_prop/index)。 |
| [`Name`](name) | 為目前的組態物件檢索名稱。 |
| [`NoWrap`](no_wrap) | 檢索 [NoWrapProp 物件](../no_wrap_prop/index)。 |
| [`Print`](print) | 檢索 [PrintProp 物件](../print_prop/index)。 |
| [`Scroll`](scroll) | 檢索 [ScrollProp 物件](../scroll_prop/index)。 |
| [`Spell`](spell) | 檢索 [SpellProp 物件](../spell_prop/index)。 |
| [`Wrap`](wrap) | 檢索 [WrapProp 物件](../wrap_prop/index)。 |

## 方法

| 方法 | 說明 |
| --- | --- |
| [`Load`](load) | 讀取組態已儲存的設定，並捨棄未儲存的變更。 |
| [`Reset`](reset) | 將組態的所有設定還原為預設值。 |
| [`Save`](save) | 儲存組態的變更。 |

## 範例

### \[JavaScript\]

以下範例會顯示目前組態的名稱和 Tab 大小。

```javascript
cfg = document.Config;
alert( cfg.Name + ": " + cfg.Indent.TabColumns );
```

## 版本

支援 EmEditor 7.00 或之後的版本。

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
