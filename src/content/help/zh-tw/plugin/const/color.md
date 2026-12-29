# 顏色常數

[`Editor_GetColor`](../macro/editor_getcolor) 函式會傳回視窗某個部分的顏色。各個部分的編號如下。這些名稱與組態屬性的[「顯示」頁面](../../dlg/properties/display/index)中的名稱相同。 {{win}}

| 常數 | 值 | 部分 |
| --- | --- | --- |
| SMART\_COLOR\_NORMAL | 0 | 一般 |
| SMART\_COLOR\_SEL | 1 | 選取範圍 |
| SMART\_COLOR\_CURLINE | 2 | 目前的行 |
| SMART\_COLOR\_QUOTE | 3 | 引用文字 |
| SMART\_COLOR\_FIND | 4 | 搜尋字串(1) |
| SMART\_COLOR\_LINK\_URL | 5 | URI |
| SMART\_COLOR\_LINK\_ID | 6 | 郵件地址 |
| SMART\_COLOR\_LINK\_TAG | 7 | 包括「多檔尋找」結果超連結的標籤 |
| SMART\_COLOR\_SINGLE\_QUOTES | 8 | 單引號內的字串 '...' |
| SMART\_COLOR\_DOUBLE\_QUOTES | 9 | 雙引號內的字串 "..." |
| SMART\_COLOR\_COMMENT | 10 | 註解 |
| SMART\_COLOR\_SCRIPT | 11 | 指令碼 |
| SMART\_COLOR\_BRACES | 12 | 配對的圓括號/方括號 |
| SMART\_COLOR\_IN\_TAG | 13 | HTML/XML 標籤 |
| SMART\_COLOR\_HILITE\_1 | 14 | 醒目提示(1) |
| SMART\_COLOR\_HILITE\_2 | 15 | 醒目提示(2) |
| SMART\_COLOR\_HILITE\_3 | 16 | 醒目提示(3) |
| SMART\_COLOR\_HILITE\_4 | 17 | 醒目提示(4) |
| SMART\_COLOR\_HILITE\_5 | 18 | 醒目提示(5) |
| SMART\_COLOR\_HILITE\_6 | 19 | 醒目提示(6) |
| SMART\_COLOR\_HILITE\_7 | 20 | 醒目提示(7) |
| SMART\_COLOR\_HILITE\_8 | 21 | 醒目提示(8) |
| SMART\_COLOR\_HILITE\_9 | 22 | 醒目提示(9) |
| SMART\_COLOR\_HILITE\_10 | 23 | 醒目提示(10) |
| SMART\_COLOR\_RETURN | 24 | 換行字元、Tab、檔案結尾標記 |
| SMART\_COLOR\_LINE | 25 | 水平/垂直線 |
| SMART\_COLOR\_PAGE\_LINE | 26 | 分頁符/僅編輯選定區域 |
| SMART\_COLOR\_LINE\_NUMBER | 27 | 行號 (數字) |
| SMART\_COLOR\_RULER | 28 | 尺規/欄標題 (數字) |
| SMART\_COLOR\_OUTSIDE | 29 | 超出區域 |
| SMART\_COLOR\_COMPARE\_CHANGE | 30 | 比較 - 變更的行 |
| SMART\_COLOR\_COMPARE\_CHAR | 31 | 比較 - 變更的字元 |
| SMART\_COLOR\_COMPARE\_ADDED | 32 | 比較 - 新增 |
| SMART\_COLOR\_COMPARE\_DELETED | 33 | 比較 - 刪除 |
| SMART\_COLOR\_COMPARE\_BLANK | 34 | 比較 - 空白 |
| SMART\_COLOR\_SPELL | 35 | 拼字錯誤 |
| SMART\_COLOR\_UNICODE | 36 | Unicode 字元 |
| SMART\_COLOR\_VERTICAL\_SEL | 37 | 垂直選取框架 |
| SMART\_COLOR\_HEX\_SEL | 38 | 十六進位檢視選取框架 |
| SMART\_COLOR\_INDENT\_GUIDES | 39 | 縮排輔助線 |
| SMART\_COLOR\_HORZ\_GRID | 40 | 水平格線 |
| SMART\_COLOR\_OUTLINE | 41 | 大綱 |
| SMART\_COLOR\_LINE\_NUMBER\_LINES | 42 | 行號 (線) |
| SMART\_COLOR\_RULER\_LINES | 43 | 尺規/欄標題 (線) |
| SMART\_COLOR\_VERTICAL\_SEPARATOR | 44 | 垂直分隔符號 |
| SMART\_COLOR\_HTML\_CHAR\_REF | 45 | HTML 字元參考 |
| SMART\_COLOR\_UCN | 46 | 通用字元名稱/百分號編碼/Base64 |
| SMART\_COLOR\_AUTO\_MARKER | 47 | 自動標記 |
| SMART\_COLOR\_MARKER\_1 | 48 | 標記 (1) |
| SMART\_COLOR\_MARKER\_2 | 49 | 標記 (2) |
| SMART\_COLOR\_MARKER\_3 | 50 | 標記 (3) |
| SMART\_COLOR\_MARKER\_4 | 51 | 標記 (4) |
| SMART\_COLOR\_MARKER\_5 | 52 | 標記 (5) |
| SMART\_COLOR\_MARKER\_6 | 53 | 標記 (6) |
| SMART\_COLOR\_MARKER\_7 | 54 | 標記 (7) |
| SMART\_COLOR\_MARKER\_8 | 55 | 標記 (8) |
| SMART\_COLOR\_MARKER\_9 | 56 | 標記 (9) |
| SMART\_COLOR\_MARKER\_10 | 57 | 標記 (10) |
| SMART\_COLOR\_MATCHING\_TAG | 58 | 配對的標籤 |
| SMART\_COLOR\_BOOKMARK | 59 | 書籤標示行 |
| SMART\_COLOR\_USER\_DEFINED\_GUIDES | 60 | 使用者定義的輔助線 |
| SMART\_COLOR\_INDICATOR\_MODIFIED | 61 | 垂直標記 - 變更過的行 |
| SMART\_COLOR\_INDICATOR\_SAVED | 62 | 垂直標記 - 變更已儲存的行 |
| SMART\_COLOR\_INDICATOR\_BOOKMARK | 63 | 垂直標記 - 書籤 |
| SMART\_COLOR\_MARKER\_MODIFIED | 64 | 捲軸標記 - 變更過的行 |
| SMART\_COLOR\_MARKER\_SAVED | 65 | 捲軸標記 - 變更已儲存的行 |
| SMART\_COLOR\_MARKER\_BOOKMARK | 66 | 捲軸標記 - 書籤 |
| SMART\_COLOR\_MARKER\_FOUND | 67 | 捲軸標記 - 找到 |
| SMART\_COLOR\_MARKER\_CURSOR | 68 | 捲軸標記 - 游標位置 |
| SMART\_COLOR\_MARKER\_COMPARE\_CHANGE | 69 | 捲軸標記 - 比較變更項 |
| SMART\_COLOR\_MARKER\_COMPARE\_ADDED | 70 | 捲軸標記 - 比較新增項 |
| SMART\_COLOR\_MARKER\_COMPARE\_DELETED | 71 | 捲軸標記 - 比較刪除項 |
| SMART\_COLOR\_HEADINGS | 72 | 標題 |
| SMART\_COLOR\_SEARCH\_SEL | 73 | 搜尋範圍 |
| SMART\_COLOR\_FILTER | 74 | 篩選 |
| SMART\_COLOR\_LINK\_URL\_VISITED | 75 | URI (瀏覽過的) |
| SMART\_COLOR\_LINK\_ID\_VISITED | 76 | 郵件地址(瀏覽過的) |
| SMART\_COLOR\_LINK\_TAG\_VISITED | 77 | 「多檔尋找」結果的超連結(瀏覽過的) |
| SMART\_COLOR\_CELL\_TEXT | 78 | CSV 儲存格選取文字 |
| SMART\_COLOR\_CELL\_BORDER | 79 | CSV 儲存格選取框架 |
| SMART\_COLOR\_FILTER\_SEPARATOR | 80 | 篩選分隔符號 |
| SMART\_COLOR\_MINIMAP\_BACKGROUND | 81 | 迷你地圖背景 |
| SMART\_COLOR\_MINIMAP\_VIEW | 82 | 迷你地圖檢視 |
| SMART\_COLOR\_LINK\_IPV4 | 83 | IPv4 位址 |
| SMART\_COLOR\_LINK\_IPV4\_VISITED | 84 | IPv4 位址 (瀏覽過的) |
| SMART\_COLOR\_LINK\_IPV6 | 85 | IPv6 位址 |
| SMART\_COLOR\_LINK\_IPV6\_VISITED | 86 | IPv6 位址 (瀏覽過的) |
| SMART\_COLOR\_HEX\_COLOR | 87 | 十六進位顏色 - #ff0080 |
| SMART\_COLOR\_RGB\_COLOR | 88 | RGB 顏色 - rgb(255,0,128) |
| SMART\_COLOR\_LINE\_NUMBER\_HOVERED | 89 | 行號 (滑鼠停留) |
| SMART\_COLOR\_RULER\_HOVERED | 90 | 尺規/欄標題 (滑鼠停留) |
| SMART\_COLOR\_LINE\_NUMBER\_SEL | 91 | 行號 (選取的行) |
| SMART\_COLOR\_RULER\_SEL | 92 | 尺規/欄標題 (選取的欄) |
| SMART\_COLOR\_LINE\_NUMBER\_CURR | 93 | 行號 (選取範圍) |
| SMART\_COLOR\_RULER\_CURR | 94 | 尺規/欄標題 (選取範圍) |
| SMART\_COLOR\_OPEN\_FILTER | 95 | 開啟篩選 |
| SMART\_COLOR\_MULTI\_SELECTION | 96 | 有多重選取的行 |
| SMART\_COLOR\_VALIDATOR\_ERROR | 97 | 語法檢查錯誤 |
| SMART\_COLOR\_VALIDATOR\_WARNING | 98 | 語法檢查警告 |
| SMART\_COLOR\_VALIDATOR\_MESSAGE | 99 | 語法檢查訊息 |
| SMART\_COLOR\_EVEN\_LINES | 100 | 偶數行 |
| SMART\_COLOR\_INVALID\_CHAR | 101 | 警告字元 |
| SMART\_COLOR\_FUZZY\_MATCH | 102 | 模糊比對 |
| SMART\_COLOR\_INDICATOR\_BOOKMARK\_HOVERED | 103 | 垂直標記 - 書籤 (滑鼠停留) |
| SMART\_COLOR\_UNCONFIRMED | 104 | AI 輔助未確認文字 |

## 另請參閱

- [Editor\_GetColor](../macro/editor_getcolor)
- [GET\_COLOR\_INFO](../structure/get_color_info)
