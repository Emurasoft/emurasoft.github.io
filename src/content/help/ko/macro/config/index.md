# Config 개체

이 개체에는 구성의 모든 설정이 들어 있습니다. 현재 문서의 구성을 가져오려면 `document.Config`를 사용합니다. 다른 구성을 가져오려면 [`Configs` 컬렉션](../configs/index)을 사용합니다. [설정 읽기 및 변경 (튜토리얼)](../tutorial/tutorial_settings)도 참조하십시오. 모든 설정의 목록은 [구성의 모든 설정](settings_list)을 참조하십시오.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`AutoSave`](auto_save) | [AutoSaveProp 개체](../auto_save_prop/index)를 검색합니다. |
| [`Backup`](backup) | [BackupProp 개체](../backup_prop/index)를 검색합니다. |
| [`Display`](display) | [DisplayProp 개체](../display_prop/index)를 검색합니다. |
| [`File`](file) | [FileProp 개체](../file_prop/index)를 검색합니다. |
| [`FileNew`](file_new) | [FileNewProp 개체](../file_new_prop/index)를 검색합니다. |
| [`FileSave`](file_save) | [FileSaveProp 개체](../file_save_prop/index)를 검색합니다. |
| [`Font`](font) | [FontProp 개체](../font_prop/index)를 검색합니다. |
| [`General`](general) | [GeneralProp 개체](../general_prop/index)를 검색합니다. |
| [`Highlight`](highlight) | [HighlightProp 개체](../highlight_prop/index)를 검색합니다. |
| [`Indent`](indent) | [IndentProp 개체](../indent_prop/index)를 검색합니다. |
| [`Keyboard`](keyboard) | [KeyboardProp 개체](../keyboard_prop/index)를 검색합니다. |
| [`LanguageServer`](language_server) | [LanguageServerProp 개체](../language_server_prop/index)를 검색합니다. |
| [`Link`](link) | [LinkProp 개체](../link_prop/index)를 검색합니다. |
| [`Mark`](mark) | [MarkProp 개체](../mark_prop/index)를 검색합니다. |
| [`Name`](name) | 현재 구성 개체의 이름을 검색합니다. |
| [`NoWrap`](no_wrap) | [NoWrapProp 개체](../no_wrap_prop/index)를 검색합니다. |
| [`Print`](print) | [PrintProp 개체](../print_prop/index)를 검색합니다. |
| [`Scroll`](scroll) | [ScrollProp 개체](../scroll_prop/index)를 검색합니다. |
| [`Spell`](spell) | [SpellProp 개체](../spell_prop/index)를 검색합니다. |
| [`Wrap`](wrap) | [WrapProp 개체](../wrap_prop/index)를 검색합니다. |

## 메서드

| 메서드 | 설명 |
| --- | --- |
| [`Load`](load) | 구성의 저장된 설정을 읽고, 저장하지 않은 변경 내용을 취소합니다. |
| [`Reset`](reset) | 구성의 모든 설정을 기본값으로 되돌립니다. |
| [`Save`](save) | 구성의 변경 내용을 저장합니다. |

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이름과 탭 크기를 표시합니다.

```javascript
cfg = document.Config;
alert( cfg.Name + ": " + cfg.Indent.TabColumns );
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.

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
