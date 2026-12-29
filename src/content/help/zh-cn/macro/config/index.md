# Config 对象

此对象包含一个配置的所有设置。要获取当前文档的配置，请使用 `document.Config`。要获取其他配置，请使用 [`Configs` 集合](../configs/index)。另请参阅[读取和更改设置 (教程)](../tutorial/tutorial_settings)。有关所有设置的列表，请参阅[配置的所有设置](settings_list)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`AutoSave`](auto_save) | 检索 [AutoSaveProp 对象](../auto_save_prop/index)。 |
| [`Backup`](backup) | 检索 [BackupProp 对象](../backup_prop/index)。 |
| [`Display`](display) | 检索 [DisplayProp 对象](../display_prop/index)。 |
| [`File`](file) | 检索 [FileProp 对象](../file_prop/index)。 |
| [`FileNew`](file_new) | 检索 [FileNewProp 对象](../file_new_prop/index)。 |
| [`FileSave`](file_save) | 检索 [FileSaveProp 对象](../file_save_prop/index)。 |
| [`Font`](font) | 检索 [FontProp 对象](../font_prop/index)。 |
| [`General`](general) | 检索 [GeneralProp 对象](../general_prop/index)。 |
| [`Highlight`](highlight) | 检索 [HighlightProp 对象](../highlight_prop/index)。 |
| [`Indent`](indent) | 检索 [IndentProp 对象](../indent_prop/index)。 |
| [`Keyboard`](keyboard) | 检索 [KeyboardProp 对象](../keyboard_prop/index)。 |
| [`LanguageServer`](language_server) | 检索 [LanguageServerProp 对象](../language_server_prop/index)。 |
| [`Link`](link) | 检索 [LinkProp 对象](../link_prop/index)。 |
| [`Mark`](mark) | 检索 [MarkProp 对象](../mark_prop/index)。 |
| [`Name`](name) | 为当前配置对象检索名称。 |
| [`NoWrap`](no_wrap) | 检索 [NoWrapProp 对象](../no_wrap_prop/index)。 |
| [`Print`](print) | 检索 [PrintProp 对象](../print_prop/index)。 |
| [`Scroll`](scroll) | 检索 [ScrollProp 对象](../scroll_prop/index)。 |
| [`Spell`](spell) | 检索 [SpellProp 对象](../spell_prop/index)。 |
| [`Wrap`](wrap) | 检索 [WrapProp 对象](../wrap_prop/index)。 |

## 方法

| 方法 | 说明 |
| --- | --- |
| [`Load`](load) | 读取配置中已保存的设置，并放弃尚未保存的更改。 |
| [`Reset`](reset) | 将配置的所有设置恢复为默认值。 |
| [`Save`](save) | 保存对配置的更改。 |

## 示例

### \[JavaScript\]

下面的示例显示当前配置的名称和制表符大小。

```javascript
cfg = document.Config;
alert( cfg.Name + ": " + cfg.Indent.TabColumns );
```

## 版本

支持 EmEditor 7.00 或之后的版本。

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
