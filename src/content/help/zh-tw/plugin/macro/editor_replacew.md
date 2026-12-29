# Editor\_ReplaceW

取代一個 Unicode 字串。此內嵌函式已過時。較新的外掛程式應改用 Editor\_FindReplace 內嵌函式。您能直接用該內嵌函式或明確地傳送
[EE\_REPLACEW](../message/ee_replacew) 訊息。

```cpp
int Editor_ReplaceW( HWND hwnd, UINT nFlags, LPCWSTR szFindReplace );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nFlags`

您能從如下值中指定一個組合。

| 值 | 含義 |
| --- | --- |
| FLAG\_FIND\_CASE | 區分大小寫。 |
| FLAG\_FIND\_EMBEDDED\_NL | 比對 CSV 文件中的內嵌新行字元，不比對其他新行字元。 |
| FLAG\_FIND\_ESCAPE | 使用逸出序列。 |
| FLAG\_FIND\_NO\_PROMPT | 即使沒有找到字串，也不顯示對話方塊。 |
| FLAG\_FIND\_ONLY\_WORD | 符合整個單字。 |
| FLAG\_FIND\_OPEN\_DOC | 搜尋同一框架視窗中所有開啟的文件。 |
| FLAG\_FIND\_REG\_EXP | 使用規則運算式。 |
| FLAG\_FIND\_SAVE\_HISTORY | 為重複搜尋儲存搜尋過的字串。 |
| FLAG\_REPLACE\_ALL | 取代所有符合的結果。 |
| FLAG\_REPLACE\_SEL\_ONLY | 當被用 FLAG\_REPLACE\_ALL 指定時，僅在選取範圍中取代。 |

`szFindReplace`

指定一個要搜尋的字串和一個用來取代的字串。您必須按照先指定要搜尋的字串，然後指定用來取代的字串這個順序，另外，兩者之間必須插入空字元 ('\\0')。

## 返回值

如果訊息成功，返回值不是零。如果訊息不成功，返回值是零。如果指定了 FLAG\_REPLACE\_ALL，返回值是取代的次數，如果沒有找到字串則為零，如果發生錯誤則為 -1。在快速檢視模式中，此訊息一律會失敗。請改用 [EE\_FIND\_REPLACE](../message/ee_find_replace) 訊息。

## 範例

以下範例會將所有 `colour` 取代為 `color`。要尋找的字串與取代後的字串之間以空字元分隔。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_ReplaceW( hwndView, FLAG_REPLACE_ALL | FLAG_FIND_CASE | FLAG_FIND_NO_PROMPT, L"colour\0color" );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
