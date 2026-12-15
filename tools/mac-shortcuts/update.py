#!/usr/bin/env python3
"""Keeps the Mac shortcut keys of the help in step with EmEditor for Mac.

The default keys of EmEditor for Mac are a table in the EmEditor source,
EmEditor/mac/src/EEKeyTable.mm. This script copies them into the help
(en, ja, ko, zh-cn, zh-tw):

  - the "(Mac)" shortcut line of every command page whose command is in the table;
  - the tables at the end of howto/mac/mac_shortcuts.md.

Usage:
  python tools/mac-shortcuts/update.py <EmEditor source> [--write]

<EmEditor source> is the folder that holds mac/ and resource-files/ (the
solution folder, EmEditor/ of the EmEditor repository). Without --write the
script only reports, and exits with 1 when the help is out of date, so it can
be used as a check. Run it again after --write: it must report no changes.

Run it whenever EEKeyTable.mm changes, and when a command page is added.
"""
import io
import os
import re
import sys

LANGS = ['en', 'ja', 'ko', 'zh-cn', 'zh-tw']
# the label of the shortcut line of a command page
LABEL = {
    'en': r'- (Default Shortcut Key|Default Keyboard Shortcut)',
    'ja': r'- (既定のショートカット)',
    'ko': r'- (기본 바로 가기 키)',
    'zh-cn': r'- (默认快捷键)',
    'zh-tw': r'- (預設捷徑|預設鍵盤快速鍵|預設快速鍵)',
}
NONE = {'en': 'None', 'ja': 'なし', 'ko': '없음', 'zh-cn': '无', 'zh-tw': '無'}
# keys of the app's menu (EEAppDelegate.mm), which the table does not have
EXTRA = {'ID_FILE_SAVE_AS': '$@s', 'ID_MARKDOWN_PREVIEW': '~@p'}
# command pages that do not name their EEID_ command
BY_FILE = {'edit/move_line_up.md': 'ID_MOVE_LINE_UP', 'edit/move_line_down.md': 'ID_MOVE_LINE_DOWN',
           'view/layout1.md': 'ID_LAYOUT1'}  # a range page: its keys are those of the first layout

NAMES = {
    'Left': '←', 'Right': '→', 'Up': '↑', 'Down': '↓', 'Home': 'Home', 'End': 'End',
    'PgUp': 'Page Up', 'PgDn': 'Page Down', 'Del': '⌦', 'Ins': 'Insert', 'Back': '⌫', 'Ret': '↩',
    'Tab': '⇥', 'BackTab': '⇥', 'Esc': 'Esc', 'Space': 'Space',
}
# the table names a key with Shift by its character on a US keyboard
SHIFTED = {')': '0', '}': ']', '{': '[', '>': '.', '_': '-', '"': "'", '^': '6', ':': ';', '@': '2', '&': '7', '!': '1'}

# the groups of the shortcuts page: the first command of each, in the order of the table
STARTS = ['ID_FILE_NEW', 'ID_EDIT_UNDO', 'ID_INSERT_DATE_TIME', 'ID_MAKE_LOWER', 'ID_BOOKMARK_TOGGLE', 'ID_EDIT_FIND', 'ID_WRAP_NONE',
          'ID_COMPARE_NEXT', 'ID_SELECT_CHAR', 'ID_LEFT', 'ID_QUICK_MACRO_RECORD', 'ID_TERMINATE_TOOL']
GROUPS = {
    'en': ['File', 'Edit', 'Insert', 'Convert', 'Bookmarks', 'Search', 'View and Window', 'Compare', 'Selection', 'Cursor Movement and Deletion', 'Macros', 'Tools'],
    'ja': ['ファイル', '編集', '挿入', '変換', 'ブックマーク', '検索', '表示とウィンドウ', '比較', '選択', 'カーソル移動と削除', 'マクロ', 'ツール'],
    'ko': ['파일', '편집', '삽입', '변환', '책갈피', '검색', '보기 및 창', '비교', '선택', '커서 이동 및 삭제', '매크로', '도구'],
    'zh-cn': ['文件', '编辑', '插入', '转换', '书签', '搜索', '查看和窗口', '比较', '选择', '光标移动和删除', '宏', '工具'],
    'zh-tw': ['檔案', '編輯', '插入', '轉換', '書籤', '搜尋', '檢視和視窗', '比較', '選取', '游標移動和刪除', '巨集', '工具'],
}
HEAD = {
    'en': 'Command | Mac default | Windows style | EmEditor for Windows',
    'ja': 'コマンド | Mac の既定 | Windows スタイル | EmEditor for Windows',
    'ko': '명령 | Mac 기본값 | Windows 스타일 | EmEditor for Windows',
    'zh-cn': '命令 | Mac 默认 | Windows 风格 | EmEditor for Windows',
    'zh-tw': '命令 | Mac 預設 | Windows 樣式 | EmEditor for Windows',
}
EEID = re.compile(r'EEID\\?_[A-Z0-9_\\]+ ?[\(（](\d+)[\)）]')


def key_text(name):
    """A key of the table ("~$@Down") as the help shows it."""
    name = name.lstrip('*')
    i = 0
    mods = set()
    while i + 1 < len(name) and name[i] in '^~$@':
        mods.add(name[i])
        i += 1
    k = name[i:]
    if k == 'BackTab':
        mods.add('$')
    if len(k) == 1:
        if k in SHIFTED:
            mods.add('$')
            k = SHIFTED[k]
        elif k == '?' and mods != {'@'}:   # (Command-? stays as the menu shows it)
            mods.add('$')
            k = '/'
        k = k.upper()
    elif not re.fullmatch(r'F\d+', k):
        k = NAMES[k]
    s = ''
    for m, sym in (('^', '⌃'), ('~', '⌥'), ('$', '⇧'), ('@', '⌘')):
        if m in mods:
            s += sym
    return s + k


def keys_text(column):
    return ', '.join(key_text(k) for k in column.split())


def read_table(src):
    """The rows of c_aKeyRows: command -> (Mac default keys, Windows-style keys), and the order."""
    text = io.open(os.path.join(src, 'mac', 'src', 'EEKeyTable.mm'), encoding='utf-8').read()
    rows = {}
    order = []
    for m in re.finditer(r'\{ "(ID_\w+)", "((?:[^"\\]|\\.)*)", (nullptr|"((?:[^"\\]|\\.)*)") \}', text):
        mac = m.group(2).replace('\\"', '"')
        win = mac if m.group(3) == 'nullptr' else m.group(4).replace('\\"', '"')
        rows[m.group(1)] = (mac, win)
        order.append(m.group(1))
    if len(rows) < 150:
        sys.exit('EEKeyTable.mm: only %d rows were read; the format of the table changed' % len(rows))
    return rows, order


def read_ids(src):
    """Command number -> ID_ names (an EEID_ of a page has the number of its ID_)."""
    ids = {}
    path = os.path.join(src, 'resource-files', 'emedloce', 'resource.h')
    for line in io.open(path, encoding='utf-8', errors='replace'):
        m = re.match(r'#define\s+(ID_\w+)\s+(\d+)\s*$', line)
        if m:
            ids.setdefault(int(m.group(2)), []).append(m.group(1))
    return ids


def title_of(line, lang):
    t = re.sub(r'\s*\{\{\w+\}\}', '', line[2:].strip())
    if lang == 'en':
        t = re.sub(r' command$', '', t, flags=re.I)
    elif lang == 'ja':
        t = re.sub(r'\s*コマンド$', '', t)
        m = re.fullmatch(r'\\\[(.*)\\\]', t)
        if m and '\\[' not in m.group(1):
            t = m.group(1)
    elif lang == 'ko':
        t = re.sub(r'\s*명령$', '', t)
    else:
        t = re.sub(r'\s*命令$', '', t)
    return t.replace('|', '\\|').replace('**', '')


def update_language(help_root, lang, rows, order, ids, write):
    root = os.path.join(help_root, lang, 'cmd')
    label = re.compile('^' + LABEL[lang] + r'( \(Mac\))?[:：]')
    changed = []
    pages = {}
    for dp, _, files in os.walk(root):
        for fn in sorted(files):
            if not fn.endswith('.md'):
                continue
            path = os.path.join(dp, fn)
            rel = os.path.relpath(path, root).replace('\\', '/')
            data = io.open(path, encoding='utf-8', newline='').read()
            nl = '\r\n' if '\r\n' in data else '\n'
            lines = data.split(nl)
            cmds = [c for n in EEID.findall(data) for c in ids.get(int(n), []) if c in rows]
            cmds = list(dict.fromkeys(cmds)) or ([BY_FILE[rel]] if rel in BY_FILE else [])
            win_lines = [i for i, l in enumerate(lines) if label.match(l) and not label.match(l).group(2)]
            if not cmds:
                continue
            if len(cmds) != 1 or len(win_lines) != 1:
                print('%s: by hand: %s: commands %s, shortcut lines %d' % (lang, rel, cmds, len(win_lines)))
                continue
            cmd = cmds[0]
            i = win_lines[0]
            win = re.split('[:：]', lines[i], maxsplit=1)[1].strip()
            if lines[0].startswith('# '):
                pages[cmd] = (title_of(lines[0], lang), '../../cmd/' + rel[:-3], win)
            new = '- %s (Mac): %s' % (label.match(lines[i]).group(1), keys_text(rows[cmd][0]) or NONE[lang])
            # after the line and its continuation lines
            j = i + 1
            while j < len(lines) and lines[j].strip() and not lines[j].startswith('- ') and not lines[j].startswith('#'):
                j += 1
            if j < len(lines) and label.match(lines[j]) and label.match(lines[j]).group(2):
                if lines[j] == new:
                    continue
                lines[j] = new
            else:
                lines.insert(j, new)
            changed.append('cmd/' + rel)
            if write:
                io.open(path, 'w', encoding='utf-8', newline='').write(nl.join(lines))

    # the tables of the shortcuts page: from its first "### " heading to the end
    table = []
    g = -1
    for cmd in order:
        if g + 1 < len(STARTS) and cmd == STARTS[g + 1]:
            g += 1
            table += ([''] if table else []) + ['### ' + GROUPS[lang][g], '', HEAD[lang], '--|--|--|--']
        elif g + 1 < len(STARTS) and STARTS[g + 1] not in rows:
            sys.exit('EEKeyTable.mm has no %s: change STARTS of this script' % STARTS[g + 1])
        if cmd not in pages:
            continue
        title, link, win = pages[cmd]
        table.append('[%s](%s) | %s | %s | %s' % (title, link, keys_text(rows[cmd][0]) or NONE[lang],
                                                    keys_text(rows[cmd][1]) or NONE[lang], win.replace('|', '\\|')))
    path = os.path.join(help_root, lang, 'howto', 'mac', 'mac_shortcuts.md')
    data = io.open(path, encoding='utf-8', newline='').read()
    nl = '\r\n' if '\r\n' in data else '\n'
    m = re.search(r'^### ', data, flags=re.M)
    if not m:
        sys.exit(path + ': no "### " heading where the tables start')
    new = data[:m.start()] + nl.join(table) + nl
    if new != data:
        changed.append('howto/mac/mac_shortcuts.md')
        if write:
            io.open(path, 'w', encoding='utf-8', newline='').write(new)
    missing = [c for c in order if c not in pages]
    return changed, missing


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    if len(args) != 1:
        sys.exit(__doc__)
    src = args[0]
    write = '--write' in sys.argv
    help_root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'src', 'content', 'help')
    rows, order = read_table(src)
    rows.update({k: (v, v) for k, v in EXTRA.items()})
    ids = read_ids(src)
    total = 0
    for lang in LANGS:
        changed, missing = update_language(help_root, lang, rows, order, ids, write)
        total += len(changed)
        print('%s: %d page(s) %s' % (lang, len(changed), 'changed' if write else 'out of date'))
        for c in changed[:20]:
            print('  ' + c)
        if len(changed) > 20:
            print('  ...')
        if missing:
            print('  commands of the table without a command page: ' + ' '.join(missing))
    if total and not write:
        sys.exit(1)


main()
