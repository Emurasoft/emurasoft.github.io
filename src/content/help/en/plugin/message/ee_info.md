# EE\_INFO

Retrieves or sets the value of one of the information parameters used by
EmEditor. You can send this message explicitly or use the
[Editor\_Info](../macro/editor_info), [Editor\_DocInfo](../macro/editor_docinfo), or [Editor\_DocInfoEx](../macro/editor_docinfoex) inline functions.

```cpp
EE_INFO
wParam = (WPARAM)(int)nCmd;
lParam = (LPARAM)lParam;
```

Or

```cpp
EE_INFO
wParam = MAKEWPARAM(nCmd, iDoc+1);
lParam = (LPARAM)lParam;
```

## Parameters

`nCmd`

Specifies a parameter to retrieve or set. This parameter can be one of the values from the following table.

| nCmd | Meaning | lParam | Return Value |
| --- | --- | --- | --- |
| EI\_GET\_ENCODE | Retrieves the encoding method to save files. | Not used. | (int)nCP<br> The encoding method. |
| EI\_SET\_ENCODE | Sets an encoding method to save files. This has no effect in Fast View mode. | (UINT)nCP<br> Specifies an encoding method, whose value begins by CODEPAGE\_. | Not used. |
| EI\_GET\_SIGNATURE | Retrieves whether to sign Unicode/UTF-8 files. | Not used. | (BOOL)bSignature<br> TRUE to sign. |
| EI\_SET\_SIGNATURE | Sets whether to sign Unicode/UTF-8 files. | (BOOL)bSignature<br> TRUE to sign. | Not used. |
| EI\_GET\_FONT\_CHARSET | Retrieves the character set to display. | Not used. | (int)nCharset<br> The character set. |
| EI\_SET\_FONT\_CHARSET | Sets a character set to display. | (int)nCharset<br> Specifies a character set whose value begins by CHARSET\_. | Not used. |
| EI\_GET\_FONT\_CP | Retrieves the code page used by the font to display. | Not used. | (UINT)nCP<br> The code page. |
| EI\_GET\_INPUT\_CP | Retrieves the code page used by the input languages. | Not used. | (UINT)nCP<br> The code page. |
| EI\_GET\_SHOW\_TAG | Retrieves whether to show the tag highlighted. | Not used. | (BOOL)bShowTag<br> TRUE to highlight the tag. |
| EI\_SET\_SHOW\_TAG | Sets whether to show the tag highlighted. | (BOOL)bShowTag<br> TRUE to highlight the tag. | Not used. |
| EI\_GET\_FILE\_NAMEA | Retrieves the file name currently opened, in bytes. | (LPSTR)szFileName<br> Specifies a pointer to a buffer to retrieve the file name. The buffer must be MAX\_PATH character long including the terminating NULL character. | Not used. |
| EI\_GET\_FILE\_NAME\_EX | Retrieves the file name currently opened, in Unicode. Supported on Version 20.6 or later. | (STRING\_BUF\*)pStringBuf<br> Specifies a pointer to a [STRING\_BUF](../structure/string_buf) structure that retrieves the file name. | Not used. |
| EI\_GET\_FILE\_NAMEW | Retrieves the file name currently opened, in Unicode. If the path has MAX\_PATH characters or more, the result is an empty string. Use EI\_GET\_FILE\_NAME\_EX for long paths. | (LPWSTR)szFileName<br> Specifies a pointer to a buffer to retrieve the file name. The buffer must be MAX\_PATH character long including the terminating NULL character. | Not used. |
| EI\_SET\_FILE\_NAMEW | Renames the file of the document. EmEditor saves the document, including unsaved changes, under the new name, and deletes the old file. If the document is untitled, changes only its name without saving a file. Supported on Version 21.6 or later. | (LPCWSTR)pszName<br> Specifies the full path of the new file. | (HRESULT)hr<br>Returns a negative value if failed. |
| EI\_IS\_PROPORTIONAL\_FONT | Retrieves whether the display font is proportional. | Not Used. | (BOOL)bProportionalFont |
| EI\_GET\_NEXT\_BOOKMARK | Finds the next bookmark position. | (INT\_PTR)yLine<br> Specifies a zero-based logical line. The search starts at the line after this line. -1 will search from the beginning of the document. | (INT\_PTR)yLine<br> Returns the searched logical line. -1 will be returned if not found. |
| EI\_GET\_HILITE\_FIND | Retrieves whether searched strings are highlighted. | Not used. | (BOOL)bShowFindHilite |
| EI\_SET\_HILITE\_FIND | Sets whether searched strings are highlighted. In Fast View mode, TRUE has no effect. | (BOOL)bShowFindHilite | Not used. |
| EI\_GET\_APP\_VERSIONA | Retrieves the version name as an ANSI string. | (LPSTR)szVersionName<br> Specifies a pointer to a buffer to retrieve the version string. The buffer must be MAX\_PATH character long including the terminating NULL character. | Not used. |
| EI\_GET\_APP\_VERSIONW | Retrieves the version name as a Unicode string. | (LPWSTR)szVersionName<br> Specifies a pointer to a buffer to retrieve the version string. The buffer must be MAX\_PATH character long including the terminating NULL character. | Not used. |
| EI\_GET\_READ\_ONLY | Retrieves whether the document is read-only. | Not used. | (BOOL)bReadOnly |
| EI\_IS\_WINDOW\_COMBINED | Retrieves whether the windows are combined. | Not used. | (BOOL)bCombined |
| EI\_WINDOW\_COMBINE | Sets whether the windows are combined. | (BOOL)bCombined<br> Combines the windows if TRUE, or separate the windows if FALSE. | Not used. |
| EI\_IS\_UNDO\_COMBINED | Retrieves whether an inserted string can be undone at once. | Not used. | (BOOL)bCombined |
| EI\_GET\_DOC\_COUNT | Retrieves the number of opened documents in the current frame window (EmEditor Professional 5.00 or later only). | (int)nFlag<br> FLAG\_TAB\_INDEX (0) counts the tabs, and FLAG\_REAL\_DOC\_INDEX (1) counts unique individual documents in a split window. | (int)nCount<br> Returns the number of documents, or 0 if nFlag is invalid. |
| EI\_INDEX\_TO\_DOC | Converts a document index to a document handle (EmEditor Professional 5.00 or later only). | Specifies the zero-based index of the document. | (HEEDOC)hDoc<br> Returns the handle to the document, or NULL if there is no such document. If the tab has two documents in a split window, returns the first one, even if the other one is active. |
| EI\_DOC\_TO\_INDEX | Converts a document handle to a document index. | Specifies the handle to the document. | (int)nIndex<br> Returns the zero-based index of the document, or -1 if the document is not in this frame window. |
| EI\_ZORDER\_TO\_DOC | Converts a document z-order to a document handle. | Specifies the zero-based z-order of the document. | (HEEDOC)hDoc<br> Returns the handle to the document, or NULL if there is no such document. If the tab has two documents in a split window, returns the first one, even if the other one is active. |
| EI\_DOC\_TO\_ZORDER | Converts a document handle to a document z-order. | Specifies the handle to the document. The document must be open in this frame window. | (int)nZOrder<br> Returns the zero-based z-order of the document. |
| EI\_GET\_ACTIVE\_INDEX | Retrieves the index of the active document. | (int)nFlag<br> FLAG\_TAB\_INDEX (0) retrieves the tab index, and FLAG\_REAL\_DOC\_INDEX (1) retrieves the index among unique individual documents in a split window. | (int)nIndex<br> Returns the zero-based index of the document. |
| EI\_SET\_ACTIVE\_INDEX | Activates the document that iDoc specifies. Use it with [Editor\_DocInfo](../macro/editor_docinfo). | Not used. | (BOOL)bSuccess<br> Returns TRUE if succeeded, or FALSE if failed. |
| EI\_GET\_FULL\_TITLEA | Retrieves the full title of the document in ANSI string. If the document is modified, the title contains an asterisk (\*). | (LPSTR)szTitle<br> Specifies the buffer to retrieve the string. The buffer must be MAX\_PATH character long including the terminating NULL character. | Not used. |
| EI\_GET\_FULL\_TITLEW | Retrieves the full title of the document in Unicode string. If the document is modified, the title contains an asterisk (\*). | (LPWSTR)szTitle<br> Specifies the buffer to retrieve the string. The buffer must be MAX\_PATH character long including the terminating NULL character. | Not used. |
| EI\_GET\_SHORT\_TITLEA | Retrieves the short title of the document in ANSI string. If the document is modified, the title contains an asterisk (\*). | (LPSTR)szTitle<br> Specifies the buffer to retrieve the string. The buffer must be MAX\_PATH character long including the terminating NULL character. | Not used. |
| EI\_GET\_SHORT\_TITLEW | Retrieves the short title of the document in Unicode string. If the document is modified, the title contains an asterisk (\*). | (LPWSTR)szTitle<br> Specifies the buffer to retrieve the string. The buffer must be MAX\_PATH character long including the terminating NULL character. | Not used. |
| EI\_GET\_SAVE\_AS\_TITLEA | Retrieves the full path of the document in ANSI string. If the document is untitled, retrieves its name, such as "Untitled-1". Use EI\_GET\_UNTITLED to check whether the document is untitled. | (LPSTR)szTitle<br> Specifies the buffer to retrieve the string. The buffer must be MAX\_PATH character long including the terminating NULL character. | Not used. |
| EI\_GET\_SAVE\_AS\_TITLEW | Retrieves the full path of the document in Unicode string. If the document is untitled, retrieves its name, such as "Untitled-1". Use EI\_GET\_UNTITLED to check whether the document is untitled. | (LPWSTR)szTitle<br> Specifies the buffer to retrieve the string. The buffer must be MAX\_PATH character long including the terminating NULL character. | Not used. |
| EI\_MOVE\_ORDER | Moves the tab of the document that iDoc specifies. | Specifies the zero-based index of the destination tab. | Not used. |
| EI\_CLOSE\_DOC | Closes the document. If the document is modified, EmEditor asks the user whether to save it. If the tab has two documents in a split window, both are closed. If it is the last document, the window is also closed. | Not used. | (BOOL)bSuccess<br> Returns TRUE if succeeded, or FALSE if failed or canceled. |
| EI\_SAVE\_DOC | Saves the document if it is modified and not read-only. If the document is untitled, the **Save As** dialog box will appear. | Not used. | Not used. |
| EI\_GET\_CURRENT\_FOLDER | Retrieves the folder of the active document. If the document is untitled, retrieves the initial folder of the configuration, or an empty string if there is none. Supported on Version 7.00 or later. | (LPWSTR)szDir<br> Specifies the buffer to retrieve the string. The buffer must be MAX\_PATH character long including the terminating NULL character. | Not used. |
| EI\_IS\_LARGE\_DOC | Retrieves whether the document is opened in disk-based mode. In this mode, EmEditor keeps the text on the disk to use less memory. Supported on Version 7.00 or later. | Not used. | (BOOL)bLarge<br> Returns TRUE if the document is opened in disk-based mode. Otherwise, it returns FALSE. |
| EI\_USE\_INI | Retrieves whether the INI files are used instead of the Registry. Supported on Version 8.00 or later. | Not used. | (BOOL)bIni<br> Returns TRUE if the INI files are used, or FALSE if the Registry is used. |
| EI\_GET\_LANGUAGE | Retrieves the currently selected language for the user interface. Supported on Version 8.00 or later. | (LPWSTR)szFolder<br> Specifies the buffer to retrieve the full path of the language folder. The buffer must be MAX\_PATH character long including the terminating NULL character. Specify NULL if you need only the language ID. | (UINT)nLangID<br> Returns the currently selected language ID. |
| EI\_COMBINE\_HISTORY | Combines all following changes into one item of Undo, until FALSE is specified. Specify TRUE before the first change, and FALSE after the last change. Supported on Version 9.00 or later. | (BOOL)bCombine<br> TRUE to start, FALSE to end. | Not used. |
| EI\_GET\_BAR\_TEXT\_COLOR | Retrieves the text color of custom bars. Supported on Version 9.00 or later. | Not used. | (COLORREF)clrText<br> Returns the RGB value of the text color. |
| EI\_GET\_BAR\_BACK\_COLOR | Retrieves the background color of custom bars. Supported on Version 9.00 or later. | Not used. | (COLORREF)clrBack<br> Returns the RGB value of the background color. |
| EI\_GET\_RETURN\_TYPE | Retrieves the return type of the specified line. If the specified line is the last line of the document and does not have a return, it retrieves the return type of the previous line. Supported on Version 9.00 or later. | (UINT\_PTR)yLogicalLine<br> Specifies the index of the logical line. | (int)nReturnType<br> Returns either RETURN\_METHOD\_BOTH, RETURN\_METHOD\_CR\_ONLY, or RETURN\_METHOD\_LF\_ONLY Returns 3 if the line is a very long line that continues to the next line, and 0 if the line does not exist. |
| EI\_GET\_ACTIVE\_DOC | Retrieves the handle to the active document. Supported on Version 10.00 or later. | Not used. | (HEEDOC)hDoc<br> Returns the handle to the document. |
| EI\_SET\_ACTIVE\_DOC | Activates a document. Supported on Version 10.00 or later. | (HEEDOC)hDoc<br>Specifies the handle to the document to be activated. | (BOOL)bSuccess<br> Returns TRUE if succeeded, or FALSE if failed. |
| EI\_GET\_SYNC\_SESSION | Retrieves the session ID of the document if the document is in comparison or synchronous scroll mode. Supported on Version 10.00 or later. | Not used. | (int)nSessionID<br> Returns the session ID if the document is in comparison or synchronous scroll mode. Returns 0 if the document is in normal mode. |
| EI\_GET\_LOC\_DLL\_INSTANCE | Retrieves the handle to the localized resource DLL instance. Supported on Version 10.00 or later. | Not used. | (HINSTANCE)hinstLoc<br> Returns the handle to the localized resource DLL instance. |
| EI\_GET\_RES\_DLL\_INSTANCE | Retrieves the handle to the resource DLL instance. Supported on Version 12.00 or later. | Not used. | (HINSTANCE)hinstRes<br> Returns the handle to the resource DLL instance. |
| EI\_GET\_CMD\_LIST\_SIZE | Retrieves the number of items available for the specified multiple-menu command. Supported on Version 13.00 or later. | The first item of the multiple-menu command ID. | (int)nCount<br>Returns the number of items available. |
| EI\_GET\_DISCARD\_UNDO | Retrieves the flag to indicate whether EmEditor discards undo information to improve the speed of replace, insert or delete. Supported on Version 14.4 or later. | Not used. | (BOOL)bDiscardUndo<br>Returns the flag. |
| EI\_SET\_DISCARD\_UNDO | Sets the flag to indicate whether EmEditor discards undo information to improve the speed of replace, insert or delete. Supported on Version 14.4 or later. | (BOOL)bDiscardUndo<br>The flag. | Not used. |
| EI\_GET\_HEADING\_LINES | Retrieves the number of lines of the headings (non-scroll area). Supported on Version 14.6 or later. | Not used. | (int)nHeadingLines |
| EI\_SET\_HEADING\_LINES | Sets the number of lines of the headings (non-scroll area). Supported on Version 14.6 or later. | (int)nHeadingLines<br> 0 to MAX\_COL\_HEADINGS (8). | Not used. |
| EI\_GET\_NARROWING\_TOP | Retrieves the top line (zero-based logical line) of the narrowing. -1 means the narrowing is not set. Supported on Version 14.6 or later. | Not used. | (int)nNarrowingTop |
| EI\_SET\_NARROWING\_TOP | Sets the top line (zero-based logical line) of the narrowing. -1 turns off the narrowing. This has no effect in Fast View mode. Supported on Version 14.6 or later. | (int)nNarrowingTop | Not used. |
| EI\_GET\_NARROWING\_BOTTOM | Retrieves the bottom of the narrowing. The value is the zero-based logical line that follows the last line of the narrowing. -1 means the narrowing is not set. Supported on Version 14.6 or later. | Not used. | (int)nNarrowingBottom |
| EI\_SET\_NARROWING\_BOTTOM | Sets the bottom of the narrowing. The value is the zero-based logical line that follows the last line of the narrowing. -1 turns off the narrowing. This has no effect in Fast View mode. Supported on Version 14.6 or later. | (int)nNarrowingBottom | Not used. |
| EI\_SET\_HILITE\_FILTER | Sets the filter using last used find information. Only the active document is allowed. | Not used. | Not used. |
| EI\_GET\_CSV | Retrieves the index of the current CSV mode, or -1 if it is not a CSV mode. Supported on Version 15.2 or later. | Not used. | (int)iCSV |
| EI\_GET\_PRINT\_PAGES | Retrieves the number of pages for the currently selected printer. Only the active document is allowed. Not supported in Fast View mode. Supported on Version 15.4 or later. | (BOOL)bSelOnly<br>Specifies whether only the selection is calculated to retrieve the number of pages. | (int)nPages |
| EI\_GET\_COMBINE\_HISTORY | Retrieves the flag that shows whether to combine the next change with the previous change as one history for Undo. | Not used. | (BOOL)bCombine |
| EI\_GET\_CELL\_MODE | Retrieves the flag that shows whether the selection mode is cell selection mode. Supported on Version 15.8 or later. | Not used. | (BOOL)bCellMode |
| EI\_SET\_CELL\_MODE | Sets the flag that shows whether the selection mode is cell selection mode. Supported on Version 15.8 or later. | (BOOL)bCellMode | Not used. |
| EI\_GET\_UNTITLED | Retrieves the flag that shows whether the document is untitled. | Not used. | (BOOL)bUntitled |
| EI\_GET\_DPI | Retrieves the DPI value at the current monitor. | Not used. | (long)nDPI |
| EI\_GET\_FILTER\_VISIBLE\_LINES\_ABOVE | Retrieves the number of visible lines above the matched lines by filters. | Not used. | (long)nLines |
| EI\_SET\_FILTER\_VISIBLE\_LINES\_ABOVE | Sets the number of visible lines above the matched lines by filters. The value also becomes the default for other documents and is saved to the settings. The lines on the screen do not change until a filter is applied again. | (long)nLines<br> 0 to MAX\_FILTER\_VISIBLE\_LINES\_ABOVE (20). | Not used. |
| EI\_GET\_FILTER\_VISIBLE\_LINES\_BELOW | Retrieves the number of visible lines below the matched lines by filters. | Not used. | (long)nLines |
| EI\_SET\_FILTER\_VISIBLE\_LINES\_BELOW | Sets the number of visible lines below the matched lines by filters. The value also becomes the default for other documents and is saved to the settings. The lines on the screen do not change until a filter is applied again. | (long)nLines<br> 0 to MAX\_FILTER\_VISIBLE\_LINES\_BELOW (20). | Not used. |
| EI\_GET\_DPI\_OPTIONS | Retrieves the options related to the monitor. Currently, only DPI\_OPTIONS\_RESIZE\_WHEN\_DPI\_CHANGED is supported. When DPI\_OPTIONS\_RESIZE\_WHEN\_DPI\_CHANGED is set, EmEditor resizes the window when the DPI is changed. Supported on Version 16.3 or later. | Not used. | (long)nFlags |
| EI\_SET\_DPI\_OPTIONS | Sets the options related to the monitor. Currently, only DPI\_OPTIONS\_RESIZE\_WHEN\_DPI\_CHANGED is supported. When DPI\_OPTIONS\_RESIZE\_WHEN\_DPI\_CHANGED is set, EmEditor resizes the window when the DPI is changed. Supported on Version 16.3 or later. | (long)nFlags | Not used. |
| EI\_GET\_REGISTERED\_NAME | Retrieves the registered name, which is displayed in the About dialog box. If the product is not registered, an empty string will be retrieved. Supported on Version 17.0 or later. | (LPWSTR)szName<br>Specifies the buffer to retrieve the string. The buffer must be MAX\_REG\_NAME character long including the terminating NULL character. | Not used. |
| EI\_VALIDATE\_CSV | Validates the CSV document, outputs errors, and optionally adjusts separator positions. The lines are not checked in Fast View mode. Supported on Version 17.2 or later. | (int)nFlags<br>You may specify a combination of VALIDATE\_ADJUST\_COLUMNS, VALIDATE\_QUIET, VALIDATE\_ADJUST\_VISIBLE\_ONLY, VALIDATE\_DETECT\_NL, VALIDATE\_QUIET\_IF\_NO\_ERROR, VALIDATE\_ADJUST\_ENLARGE\_ONLY, VALIDATE\_DETECT\_CSV, VALIDATE\_ASYNC, and VALIDATE\_NO\_STATUS\_MSG. | (int)nResults<br>Return values are combination of CSV\_ADJUSTED, CSV\_NL\_EMBEDDED, CSV\_ABORT, CSV\_INVALID\_QUOTES, CSV\_INCONSISTENT\_COLUMNS, CSV\_NOT\_CSV, CSV\_ASYNC\_SUCCESS, and CSV\_ASYNC\_RUNNING. The return value of 0 means there were no errors. |
| EI\_GET\_CLIENT\_RECT\_NO\_BARS | Retrieves the coordinates of the editor view excluding the area occupied by scroll bars and the Minimap. Supported on Version 17.2 or later. | (RECT\*)pRect | Returns TRUE if succeeded, or FALSE if failed. |
| EI\_REFRESH\_COMMON\_SETTINGS | Loads common settings and refreshes the EmEditor window. | Not used. | Not used. |
| EI\_GET\_NEWLINE\_CODE | Retrieves the newline character code used in the document. | Not used. | Returns FLAG\_CR\_AND\_LF, FLAG\_CR\_ONLY, FLAG\_LF\_ONLY, or FLAG\_NEWLINE\_MIXED. In Fast View mode, returns FLAG\_ABORT until EmEditor has read the whole file. |
| EI\_GET\_MEMORY\_SIZE | Retrieves the memory size used in the document. The default value can be specified in the **Memory Size** text box in the [**Advanced** page](../../dlg/customize/advanced/index) of the **Customize** dialog box. | Not used. | (long)nBits<br>Returns the memory size as a power of two. For example, 27 means 128 MB (2 to the power of 27 bytes). |
| EI\_SET\_MEMORY\_SIZE | Sets the memory size used in the document. The default value can be specified in the **Memory Size** text box in the [**Advanced** page](../../dlg/customize/advanced/index) of the **Customize** dialog box. | (long)nBits<br>Specifies the required memory size as a power of two. For example, 27 means 128 MB. | Returns the new memory size as a power of two. This value may become greater than the specified size if the document already uses greater memory size than the specified size. |
| EI\_GET\_BOOKMARK\_COUNT | Retrieves the number of bookmarks in the document. | Not used. | Returns the number of bookmarks in the document. |
| EI\_SYNC\_NOW | Triggers EmEditor to sync now. | (UINT)nFlags<br>You may specify a combination of SYNC\_FLAG\_SEND, SYNC\_FLAG\_RECEIVE, SYNC\_FLAG\_FORCE, and SYNC\_FLAG\_REFRESH\_UI. | Not used. |
| EI\_GET\_CHAR\_TYPE | Retrieves the type of the character. Supported on Version 19.1 or later. | (LPCWSTR)pch | Returns the type of the character. It can be one of the following types:<br>CHAR\_NULL, CHAR\_SPACE, CHAR\_MARK, CHAR\_ALPHANUMERIC, CHAR\_KANA , CHAR\_KANA\_MARK , CHAR\_DB\_SPACE, CHAR\_DB\_MARK, CHAR\_DB\_ALPHANUMERIC, CHAR\_DB\_HIRA, CHAR\_DB\_KATA, CHAR\_DB\_KANJI, CHAR\_DB\_KANA\_MARK, CHAR\_SECOND\_DB, CHAR\_HANGUL, CHAR\_DB\_HANGUL. |
| EI\_FILE\_POS\_TO\_LOGICAL | Converts a file position to the logical position. Supported on Version 20.1 or later. | (FILE\_POS\_INFO\*)pFilePosInfo | Not used. |
| EI\_LOGICAL\_TO\_FILE\_POS | Converts a logical position to the file position. Supported on Version 20.1 or later. | (FILE\_POS\_INFO\*)pFilePosInfo | Not used. |
| EI\_CELL\_TO\_LOGICAL | Converts a cell position to the logical position. Supported on Version 20.1 or later. | (CELL\_LOGICAL\_INFO\*)pCellLogicalInfo | Not used. |
| EI\_LOGICAL\_TO\_CELL | Converts a logical position to the cell position. Supported on Version 20.1 or later. | (CELL\_LOGICAL\_INFO\*)pCellLogicalInfo | Not used. |
| EI\_IS\_VERY\_DARK | Checks if the dark mode is supported in the system, and whether the user selects the very dark mode if supported. Supported on Version 20.5 or later. | Not used. | Returns TRUE if the user selects the very dark mode, FALSE if not, or NOT\_SUPPORTED if the dark mode is not supported in the system. |
| EI\_WM\_INITDIALOG | Called inside the WM\_INITDIALOG message in a dialog procedure to support the very dark mode. Supported on Version 20.5 or later. | (HWND)hWnd | Not used. |
| EI\_WM\_CTLCOLOR | Called inside the WM\_CTLCOLORDLG, WM\_CTLCOLORSTATIC, WM\_CTLCOLOREDIT, WM\_CTLCOLORBTN, and WM\_CTLCOLORLISTBOX messages in a dialog procedure to support the very dark mode. Supported on Version 20.5 or later. | (WPARAM)wParam<br>You can pass the wParam of the WM\_CTLCOLORxxx messages. | Returns a brush if the very dark mode is selected. You must pass this value to the dialog procedure return value. |
| EI\_WM\_THEMECHANGED | Called inside the WM\_THEMECHANGED message in a dialog procedure to support the very dark mode. Supported on Version 20.5 or later. | (HWND)hWnd | Not used. |
| EI\_INIT\_LISTVIEW | Initializes a listview control to support the very dark mode. Supported on Version 20.5 or later. | (HWND)hWnd | Not used. |
| EI\_GET\_VIEW\_FONT | Retrieves the handle to the currently selected editor font. Supported on Version 20.7 or later. | Not used. | (HFONT)hFont |
| EI\_GET\_HIDE\_QUOTES | Retrieves a flag indicating whether the Unquoted/Unescaped View is enabled in the CSV cell selection mode. Supported on Version 20.7 or later. | Not used. | (BOOL)bHideQuotes |
| EI\_SET\_HIDE\_QUOTES | Sets whether the Unquoted/Unescaped View is enabled. TRUE also turns on the cell selection mode, and has no effect if the document is not in CSV mode. FALSE restores the previous selection mode. Supported on Version 20.7 or later. | (BOOL)bHideQuotes | Not used. |
| EI\_ENABLE\_WM\_CHAR | Used internally. Supported on Version 20.8 or later. | Not used. | Used internally. |
| EI\_GET\_SYNC | Retrieves the path to the sync folder. Supported on Version 20.9 or later. | (LPWSTR)szDir<br>Specifies the buffer to retrieve the string. The buffer must be MAX\_PATH character long including the terminating NULL character. | Returns a combination of SYNC\_SETTINGS\_SEND, SYNC\_SETTINGS\_RECEIVE, and SYNC\_VIA\_NETWORK\_FOLDER. SYNC\_SETTINGS\_SEND is not included until this computer has joined the sync folder. Returns 0 if the sync of plug-ins is not enabled, if the sync folder cannot be reached, or if szDir is NULL. |
| EI\_GET\_SPLIT | Retrieves the split status. Supported on Version 21.4 or later. | Not used. | Returns one of following values: SPLIT\_NONE, SPLIT\_HORZ, SPLIT\_VERT, SPLIT\_BOTH, SPLIT\_2\_HORZ, or SPLIT\_2\_VERT |
| EI\_GET\_SUM | Retrieves the sum and count of numbers contained in the selection. Only the active document is allowed. Supported on Version 21.5 or later. | (SUM\_INFO\*)pSumInfo<br>The cbSize member must be set to sizeof(SUM\_INFO). | Returns TRUE if cbSize is valid and there is an active view, or FALSE otherwise. The other members are not changed if the sum cannot be calculated. |
| EI\_GET\_CONFIG | Retrieves the selected configuration name. Supported on Version 21.8 or later. | Specifies a pointer to a buffer to retrieve the configuration name. The buffer must be MAX\_CONFIG\_NAME character long including the terminating NULL character. | Not used. |
| EI\_SET\_CONFIG | Changes to a specified configuration. Supported on Version 21.8 or later. | Specifies a configuration name. | (BOOL)bSuccess |
| EI\_SAVE\_FILE | Saves the document under the specified name. The document then has this name. To save a copy, use [Editor\_DocSaveFileW](../macro/editor_docsavefilew) with bReplace = FALSE. Supported on Version 21.8 or later. | (LPCWSTR)pszFileName<br> Specifies a full path file name. If NULL, the **Save As** dialog box will appear. | (BOOL)bSuccess |
| EI\_INDEX\_TO\_DOC\_REAL | Converts a document index to a document handle. Unlike EI\_INDEX\_TO\_DOC, this command counts unique individual documents in a split window. Supported on Version 21.8 or later. | Specifies the zero-based index of the document. | (HEEDOC)hDoc<br>Returns the handle to the document, or NULL if there is no such document. |
| EI\_DOC\_TO\_INDEX\_REAL | Converts a document handle to a document index. Unlike EI\_DOC\_TO\_INDEX, this command counts unique individual documents in a split window. Supported on Version 21.8 or later. | Specifies the handle to the document. | (int)nIndex<br>Returns the zero-based index of the document, or -1 if the document is not in this frame window. |
| EI\_GET\_TITLE | Retrieves the title that was set by EI\_SET\_TITLE. An empty string is retrieved if no title was set. To retrieve the title that EmEditor displays, use EI\_GET\_FULL\_TITLEW or EI\_GET\_SHORT\_TITLEW. Supported on Version 21.8 or later. | (STRING\_BUF\*)pStringBuf<br> Specifies a pointer to a [STRING\_BUF](../structure/string_buf) structure that retrieves the title. If 0, the return value is the required buffer size. | (size\_t)cch<br>If lParam is 0, returns the required buffer size in characters including the terminating NULL character. Otherwise, not used. |
| EI\_SET\_TITLE | Sets the title of the current document. The title may contain long and short titles separated by a linefeed (\\n). Supported on Version 21.8 or later. | (LPCWSTR)pszTitle<br> Specifies a new title. An empty string restores the usual title. Do not specify NULL. | (HRESULT)hr<br>Returns a negative value if failed. |
| EI\_SET\_WEB | Sets the flags of the Web Browser. Supported on Version 23.0 or later. | (UINT)nFlags<br> Specifies a combination of FLAG\_OPEN\_WEB, FLAG\_CLOSE\_WEB, and FLAG\_FOCUS\_WEB. | Not used. |
| EI\_OPEN\_WEB | Opens a website of the specified URL. Supported on Version 23.0 or later. | (LPCWSTR)pszURL<br> Specifies a URL. | (BOOL)bSuccess<br>Returns TRUE if succeeded, or FALSE if failed. |
| EI\_GET\_MARKDOWN\_PREVIEW | Retrieves whether the Markdown Design View is set. Supported on Version 24.4 or later. | Not used. | (BOOL)bMarkdownPreview<br> Markdown Design View if TRUE |
| EI\_SET\_MARKDOWN\_PREVIEW | Sets the flag that shows whether the Markdown Design View is used. This does not open or close the view. Supported on Version 24.4 or later. | (BOOL)bMarkdownPreview<br> Markdown Design View if TRUE | Not used. |
| EI\_IS\_CHATAI\_INSTALLED | Retrieves whether the ChatAI plug-in is installed. Supported on Version 25.0 or later. | Must be 0. | (BOOL)bInstalled<br>TRUE if the ChatAI plug-in is installed |
| EI\_RESET\_BOOKMARK | Resets a specified bookmark in a document or all bookmarks in all open documents. Supported on Version 25.1 or later. | (INT\_PTR)y<br> Specifies the zero-based logical line to reset a bookmark, or all bookmarks in all open documents if -1. | Not used. |
| EI\_BRING\_CUSTOM\_BAR\_TOP | Brings the specified custom bar to the top. Supported on Version 25.1 or later. | (HWND)hwndClient<br>Specifies the client window | (int)iCustomBar<br>Specifies the custom bar position if found, or -1 if the custom bar is not found. |
| EI\_GET\_FAST\_VIEW | Retrieves whether the document is in Fast View mode (EmEditor Professional 26.3 or later only). Supported on Version 26.3 or later. | Not used. | (BOOL)bFastView<br> TRUE if the document is in Fast View mode. |
| EI\_GET\_FAST\_VIEW\_DIFF\_PATH | Retrieves the path of the diff file of Fast View mode for a file (EmEditor Professional 26.4 or later only). If no diff file is found for the file, retrieves the path where the **Save Diff** command would save the diff file. Supported on Version 26.4 or later. | (FAST\_VIEW\_DIFF\_PATH\_INFO\*)pInfo<br> Specifies a pointer to the [FAST\_VIEW\_DIFF\_PATH\_INFO](../structure/fast_view_diff_path_info) structure. | (size\_t)cch<br> The length of the path in characters, not including the terminating NULL, or 0 if failed. |
| EI\_GET\_TOOLBAR\_ICON\_STYLE | Retrieves the icon style of the toolbars (EmEditor Professional 26.5 or later only). | Not used. | (int)nStyle<br> Returns TOOLBAR\_ICON\_STYLE\_CLASSIC (0) or TOOLBAR\_ICON\_STYLE\_MODERN (1). Older versions return 0. |
| EI\_GET\_TOOLBAR\_TEXT\_COLOR | Retrieves the text color of the toolbars, which is also the color of the images of the Modern style (EmEditor Professional 26.5 or later only). Supported on Version 26.5 or later. | Not used. | (COLORREF)clrText<br> Returns the RGB value of the text color. |

`iDoc`

Specifies the index of the tab of the target document. A one-based index should be specified at the higher word of wParam. If the tab has two documents in a split window, the active one is targeted. If 0 is specified at the higher word of wParam, the currently active document will
be targeted. This parameter may not be used depending on nCmd. In this case, the higher word of wParam must be 0.

`lParam`

Depends on the parameter specified.

## Return Values

Depends on the parameter specified.

## Version

Supported in EmEditor Professional Version 3.00 or later. However, the iDoc parameter is only supported on Version 5.00 or later.
