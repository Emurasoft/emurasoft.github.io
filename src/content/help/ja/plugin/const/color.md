# 色の定数

[`Editor_GetColor`](../macro/editor_getcolor) 関数は、ウィンドウの指定した部分の色を返します。各部分の番号は次のとおりです。名前は、構成のプロパティの[表示ページ](../../dlg/properties/display/index)に表示される名前と同じです。 {{win}}

| 定数 | 値 | 部分 |
| --- | --- | --- |
| SMART\_COLOR\_NORMAL | 0 | 通常 |
| SMART\_COLOR\_SEL | 1 | 選択状態 |
| SMART\_COLOR\_CURLINE | 2 | カーソルのある行 |
| SMART\_COLOR\_QUOTE | 3 | 引用マークで始まる行 |
| SMART\_COLOR\_FIND | 4 | 検索した文字列 (1) |
| SMART\_COLOR\_LINK\_URL | 5 | URI |
| SMART\_COLOR\_LINK\_ID | 6 | メール アドレス |
| SMART\_COLOR\_LINK\_TAG | 7 | ファイルから検索ハイパーリンクを含むタグ |
| SMART\_COLOR\_SINGLE\_QUOTES | 8 | 1重引用符で囲まれた文字列 '...' |
| SMART\_COLOR\_DOUBLE\_QUOTES | 9 | 2重引用符で囲まれた文字列 "..." |
| SMART\_COLOR\_COMMENT | 10 | コメント |
| SMART\_COLOR\_SCRIPT | 11 | スクリプト |
| SMART\_COLOR\_BRACES | 12 | 対応する括弧 |
| SMART\_COLOR\_IN\_TAG | 13 | HTML/XMLタグ |
| SMART\_COLOR\_HILITE\_1 | 14 | 強調文字列(1) |
| SMART\_COLOR\_HILITE\_2 | 15 | 強調文字列(2) |
| SMART\_COLOR\_HILITE\_3 | 16 | 強調文字列(3) |
| SMART\_COLOR\_HILITE\_4 | 17 | 強調文字列(4) |
| SMART\_COLOR\_HILITE\_5 | 18 | 強調文字列(5) |
| SMART\_COLOR\_HILITE\_6 | 19 | 強調文字列(6) |
| SMART\_COLOR\_HILITE\_7 | 20 | 強調文字列(7) |
| SMART\_COLOR\_HILITE\_8 | 21 | 強調文字列(8) |
| SMART\_COLOR\_HILITE\_9 | 22 | 強調文字列(9) |
| SMART\_COLOR\_HILITE\_10 | 23 | 強調文字列(10) |
| SMART\_COLOR\_RETURN | 24 | 改行コード、タブ、EOF |
| SMART\_COLOR\_LINE | 25 | 水平/垂直罫線 |
| SMART\_COLOR\_PAGE\_LINE | 26 | ページ区切り線/部分編集 |
| SMART\_COLOR\_LINE\_NUMBER | 27 | 行番号 (数字) |
| SMART\_COLOR\_RULER | 28 | ルーラー/列ヘッダー (数字) |
| SMART\_COLOR\_OUTSIDE | 29 | 表示領域の外側 |
| SMART\_COLOR\_COMPARE\_CHANGE | 30 | 比較 - 変更行 |
| SMART\_COLOR\_COMPARE\_CHAR | 31 | 比較 - 変更文字 |
| SMART\_COLOR\_COMPARE\_ADDED | 32 | 比較 - 追加 |
| SMART\_COLOR\_COMPARE\_DELETED | 33 | 比較 - 削除 |
| SMART\_COLOR\_COMPARE\_BLANK | 34 | 比較 - 空白 |
| SMART\_COLOR\_SPELL | 35 | 不正なスペル |
| SMART\_COLOR\_UNICODE | 36 | Unicode文字 |
| SMART\_COLOR\_VERTICAL\_SEL | 37 | 箱型選択枠 |
| SMART\_COLOR\_HEX\_SEL | 38 | 16進数表示の選択枠 |
| SMART\_COLOR\_INDENT\_GUIDES | 39 | インデント ガイド |
| SMART\_COLOR\_HORZ\_GRID | 40 | 水平グリッド |
| SMART\_COLOR\_OUTLINE | 41 | アウトライン |
| SMART\_COLOR\_LINE\_NUMBER\_LINES | 42 | 行番号 (線) |
| SMART\_COLOR\_RULER\_LINES | 43 | ルーラー/列ヘッダー (線) |
| SMART\_COLOR\_VERTICAL\_SEPARATOR | 44 | 垂直区切り線 |
| SMART\_COLOR\_HTML\_CHAR\_REF | 45 | HTML文字参照 |
| SMART\_COLOR\_UCN | 46 | Universal Character Names/パーセント エンコーディング/Base64 |
| SMART\_COLOR\_AUTO\_MARKER | 47 | 自動マーカー |
| SMART\_COLOR\_MARKER\_1 | 48 | マーカー (1) |
| SMART\_COLOR\_MARKER\_2 | 49 | マーカー (2) |
| SMART\_COLOR\_MARKER\_3 | 50 | マーカー (3) |
| SMART\_COLOR\_MARKER\_4 | 51 | マーカー (4) |
| SMART\_COLOR\_MARKER\_5 | 52 | マーカー (5) |
| SMART\_COLOR\_MARKER\_6 | 53 | マーカー (6) |
| SMART\_COLOR\_MARKER\_7 | 54 | マーカー (7) |
| SMART\_COLOR\_MARKER\_8 | 55 | マーカー (8) |
| SMART\_COLOR\_MARKER\_9 | 56 | マーカー (9) |
| SMART\_COLOR\_MARKER\_10 | 57 | マーカー (10) |
| SMART\_COLOR\_MATCHING\_TAG | 58 | 対応タグ |
| SMART\_COLOR\_BOOKMARK | 59 | ブックマークされた行 |
| SMART\_COLOR\_USER\_DEFINED\_GUIDES | 60 | ユーザー定義ガイド |
| SMART\_COLOR\_INDICATOR\_MODIFIED | 61 | 垂直インジケーター - 変更行 |
| SMART\_COLOR\_INDICATOR\_SAVED | 62 | 垂直インジケーター - 保存行 |
| SMART\_COLOR\_INDICATOR\_BOOKMARK | 63 | 垂直インジケーター - ブックマーク |
| SMART\_COLOR\_MARKER\_MODIFIED | 64 | スクロール バー マーカー - 変更行 |
| SMART\_COLOR\_MARKER\_SAVED | 65 | スクロール バー マーカー - 保存行 |
| SMART\_COLOR\_MARKER\_BOOKMARK | 66 | スクロール バー マーカー - ブックマーク |
| SMART\_COLOR\_MARKER\_FOUND | 67 | スクロール バー マーカー - 検索 |
| SMART\_COLOR\_MARKER\_CURSOR | 68 | スクロール バー マーカー - カーソル位置 |
| SMART\_COLOR\_MARKER\_COMPARE\_CHANGE | 69 | スクロール バー マーカー - 比較 - 変更行 |
| SMART\_COLOR\_MARKER\_COMPARE\_ADDED | 70 | スクロール バー マーカー - 比較 - 追加 |
| SMART\_COLOR\_MARKER\_COMPARE\_DELETED | 71 | スクロール バー マーカー - 比較 - 削除 |
| SMART\_COLOR\_HEADINGS | 72 | ヘディング |
| SMART\_COLOR\_SEARCH\_SEL | 73 | 検索範囲 |
| SMART\_COLOR\_FILTER | 74 | フィルター |
| SMART\_COLOR\_LINK\_URL\_VISITED | 75 | URI (表示済み) |
| SMART\_COLOR\_LINK\_ID\_VISITED | 76 | メール アドレス (表示済み) |
| SMART\_COLOR\_LINK\_TAG\_VISITED | 77 | ファイルから検索ハイパーリンク (表示済み) |
| SMART\_COLOR\_CELL\_TEXT | 78 | CSVセル選択テキスト |
| SMART\_COLOR\_CELL\_BORDER | 79 | CSVセル選択枠 |
| SMART\_COLOR\_FILTER\_SEPARATOR | 80 | フィルター区切り |
| SMART\_COLOR\_MINIMAP\_BACKGROUND | 81 | ミニマップ背景 |
| SMART\_COLOR\_MINIMAP\_VIEW | 82 | ミニマップ ビュー |
| SMART\_COLOR\_LINK\_IPV4 | 83 | IPv4 アドレス |
| SMART\_COLOR\_LINK\_IPV4\_VISITED | 84 | IPv4 アドレス (表示済み) |
| SMART\_COLOR\_LINK\_IPV6 | 85 | IPv6 アドレス |
| SMART\_COLOR\_LINK\_IPV6\_VISITED | 86 | IPv6 アドレス (表示済み) |
| SMART\_COLOR\_HEX\_COLOR | 87 | 16進数表記のカラー コード - #ff0080 |
| SMART\_COLOR\_RGB\_COLOR | 88 | RGB 表記のカラー コード - rgb(255,0,128) |
| SMART\_COLOR\_LINE\_NUMBER\_HOVERED | 89 | 行番号 (ポイント) |
| SMART\_COLOR\_RULER\_HOVERED | 90 | ルーラー/列ヘッダー (ポイント) |
| SMART\_COLOR\_LINE\_NUMBER\_SEL | 91 | 行番号 (行選択) |
| SMART\_COLOR\_RULER\_SEL | 92 | ルーラー/列ヘッダー (列選択) |
| SMART\_COLOR\_LINE\_NUMBER\_CURR | 93 | 行番号 (選択) |
| SMART\_COLOR\_RULER\_CURR | 94 | ルーラー/列ヘッダー (選択) |
| SMART\_COLOR\_OPEN\_FILTER | 95 | 開くフィルター |
| SMART\_COLOR\_MULTI\_SELECTION | 96 | 複数選択のある行 |
| SMART\_COLOR\_VALIDATOR\_ERROR | 97 | 構文チェックのエラー |
| SMART\_COLOR\_VALIDATOR\_WARNING | 98 | 構文チェックの警告 |
| SMART\_COLOR\_VALIDATOR\_MESSAGE | 99 | 構文チェックのメッセージ |
| SMART\_COLOR\_EVEN\_LINES | 100 | 偶数行 |
| SMART\_COLOR\_INVALID\_CHAR | 101 | 警告すべき文字 |
| SMART\_COLOR\_FUZZY\_MATCH | 102 | あいまい一致 |
| SMART\_COLOR\_INDICATOR\_BOOKMARK\_HOVERED | 103 | 垂直インジケーター - ブックマーク (ポイント) |
| SMART\_COLOR\_UNCONFIRMED | 104 | AI 支援の未確定テキスト |

## 関連項目

- [Editor\_GetColor](../macro/editor_getcolor)
- [GET\_COLOR\_INFO](../structure/get_color_info)
