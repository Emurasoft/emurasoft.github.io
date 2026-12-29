# Config オブジェクト

このオブジェクトには、構成のすべての設定が含まれています。現在の文書の構成を取得するには、`document.Config` を使用します。ほかの構成を取得するには、[`Configs` コレクション](../configs/index)を使用します。[設定を取得、変更する (チュートリアル)](../tutorial/tutorial_settings)も参照してください。すべての設定の一覧については、[構成のすべての設定](settings_list)を参照してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`AutoSave`](auto_save) | [AutoSaveProp オブジェクト](../auto_save_prop/index) を取得します。 |
| [`Backup`](backup) | [BackupProp オブジェクト](../backup_prop/index) を取得します。 |
| [`Display`](display) | [DisplayProp オブジェクト](../display_prop/index) を取得します。 |
| [`File`](file) | [FileProp オブジェクト](../file_prop/index) を取得します。 |
| [`FileNew`](file_new) | [FileNewProp オブジェクト](../file_new_prop/index) を取得します。 |
| [`FileSave`](file_save) | [FileSave オブジェクト](../file_save_prop/index) を取得します。 |
| [`Font`](font) | [FontPtop オブジェクト](../font_prop/index) を取得します。 |
| [`General`](general) | [GeneralProp オブジェクト](../general_prop/index) を取得します。 |
| [`Highlight`](highlight) | [HighlightProp オブジェクト](../highlight_prop/index) を取得します。 |
| [`Indent`](indent) | [IndentProp オブジェクト](../indent_prop/index) を取得します。 |
| [`Keyboard`](keyboard) | [KeyboardProp オブジェクト](../keyboard_prop/index) を取得します。 |
| [`LanguageServer`](language_server) | [LanguageServerProp オブジェクト](../language_server_prop/index) を取得します。 |
| [`Link`](link) | [LinkProp オブジェクト](../link_prop/index) を取得します。 |
| [`Mark`](mark) | [MarkProp オブジェクト](../mark_prop/index) を取得します。 |
| [`Name`](name) | 現在の構成のオブジェクトの名前を取得します。 |
| [`NoWrap`](no_wrap) | [NoWrapProp オブジェクト](../no_wrap_prop/index) 取得します。 |
| [`Print`](print) | [PrintProp オブジェクト](../print_prop/index) を取得します。 |
| [`Scroll`](scroll) | [ScrollProp オブジェクト](../scroll_prop/index) を取得します。 |
| [`Spell`](spell) | [SpellProp オブジェクト](../spell_prop/index) を取得します。 |
| [`Wrap`](wrap) | [WrapProp オブジェクト](../wrap_prop/index) を取得します。 |

## メソッド

| メソッド | 説明 |
| --- | --- |
| [`Load`](load) | 保存されている構成の設定を読み込み、保存していない変更を破棄します。 |
| [`Reset`](reset) | 構成のすべての設定を既定値に戻します。 |
| [`Save`](save) | 構成の変更を保存します。 |

## 例

### \[JavaScript\]

次の例では、現在の構成の名前とタブのサイズを表示します。

```javascript
cfg = document.Config;
alert( cfg.Name + ": " + cfg.Indent.TabColumns );
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。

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
