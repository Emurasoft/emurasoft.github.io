# EE\_REPLACEA

取代一個 ANSI 字串。該訊息已過時。較新的外掛程式應改用 EE\_FIND\_REPLACE 訊息。您能明確地傳送該訊息或用
[Editor\_ReplaceA](../macro/editor_replacea) 內嵌函式。

```cpp
EE_REPLACEA
wParam = (WPARAM) (UINT) nFlags;
lParam = (LPARAM) (LPCSTR) szFindReplace;
```

## 參數

`nFlags`

您能從如下值中指定一個組合。

| 值 | 含義 |
| --- | --- |
| FLAG\_FIND\_CASE | 區分大小寫。 |
| FLAG\_FIND\_EMBEDDED\_NL | 比對 CSV 文件中的內嵌新行字元，不比對其他新行字元。 |
| FLAG\_FIND\_ESCAPE | 使用轉義序列。 |
| FLAG\_FIND\_NO\_PROMPT | 即使沒有找到字串，也不顯示對話方塊。 |
| FLAG\_FIND\_ONLY\_WORD | 符合整個單字。 |
| FLAG\_FIND\_OPEN\_DOC | 搜尋同一框架視窗中所有開啟的文件。 |
| FLAG\_FIND\_REG\_EXP | 使用規則運算式。 |
| FLAG\_FIND\_SAVE\_HISTORY | 為重複搜尋儲存搜尋過的字串。 |
| FLAG\_REPLACE\_ALL | 取代所有符合的結果。 |
| FLAG\_REPLACE\_SEL\_ONLY | 當被用 FLAG\_REPLACE\_ALL 指定時，僅在選取範圍中取代。 |

`szFindReplace`

指定一個要搜尋的字串和一個用來取代的字串。您必須按照先指定要搜尋的字串，然後指定用來取代的字串這個順序，另外，兩者之間必須插入空字元 ('\\0')。字串會使用文件編碼對應的 ANSI 字碼頁轉換為 Unicode。如果編碼是 Unicode (包括 UTF-8)，則使用系統 ANSI 字碼頁。

## 返回值

如果訊息成功，返回值不是零。如果訊息不成功，返回值是零。如果指定了 FLAG\_REPLACE\_ALL，返回值是取代的次數，如果沒有找到字串則為零，如果發生錯誤則為 -1。在快速檢視模式中，此訊息一律會失敗。請改用 [EE\_FIND\_REPLACE](ee_find_replace) 訊息。
