# Editor\_FindW

搜尋一個 Unicode 字串。此內嵌函式已過時。較新的外掛程式應改用 Editor\_FindReplace 內嵌函式。您能直接用該內嵌函式或明確地傳送
[EE\_FINDW](../message/ee_findw) 訊息。

```cpp
int Editor_FindW( HWND hwnd, UINT nFlags, LPCWSTR szFind );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nFlags`

您能從如下值中指定一個組合。

| 值 | 含義 |
| --- | --- |
| FLAG\_FIND\_AROUND | 移動到文字的開始/結束處。 |
| FLAG\_FIND\_BOOKMARK | 在有符合的字串的行上設定書籤。 |
| FLAG\_FIND\_CASE | 區分大小寫。 |
| FLAG\_FIND\_COUNT | 計算符合字串的出現次數。 |
| FLAG\_FIND\_EMBEDDED\_NL | 比對 CSV 文件中的內嵌新行字元，不比對其他新行字元。 |
| FLAG\_FIND\_ESCAPE | 使用逸出序列。 |
| FLAG\_FIND\_EXTRACT | 將符合的行擷取到新文件。支援 14.6 或之後的版本。 |
| FLAG\_FIND\_NEXT | 從游標處往下搜尋字串。如果沒有設定該旗標，則往上搜尋字串。 |
| FLAG\_FIND\_NO\_PROMPT | 即使沒有找到任何字串，也不顯示對話方塊。 |
| FLAG\_FIND\_ONLY\_WORD | 符合整個單字。 |
| FLAG\_FIND\_OPEN\_DOC | 搜尋同一框架視窗中所有開啟的文件。 |
| FLAG\_FIND\_REG\_EXP | 使用規則運算式。 |
| FLAG\_FIND\_SAVE\_HISTORY | 為重複搜尋儲存搜尋過的字串。 |
| FLAG\_FIND\_SELECT\_ALL | 選取所有符合的字串。 |
| FLAG\_FIND\_SEL\_ONLY | 僅在選取範圍內搜尋。支援 14.6 或之後的版本。 |

`szFind`

指定一個要搜尋的字串。

## 返回值

如果找到搜尋的字串，返回 1，如果沒有找到，返回 0。但是，如果指定了 FLAG\_FIND\_COUNT、FLAG\_FIND\_BOOKMARK、FLAG\_FIND\_SELECT\_ALL 或 FLAG\_FIND\_EXTRACT 旗標，返回值是文件中符合字串的出現次數。然而，如果從游標位置往指定方向沒有找到搜尋的字串，即使在文件的其餘部分找到符合的字串，返回值也是 0。

## 範例

以下範例會選取下一個 `TODO`，並在最後一個之後從開頭重新開始。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	if( !Editor_FindW( hwndView, FLAG_FIND_NEXT | FLAG_FIND_CASE | FLAG_FIND_AROUND | FLAG_FIND_NO_PROMPT, L"TODO" ) ){
		Editor_SetStatusW( hwndView, L"No TODO was found." );
	}
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
