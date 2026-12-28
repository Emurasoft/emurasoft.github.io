# Values of Constants (Constants)

This table lists the constants, their values, and the pages that explain them. In a macro, write the names instead of the values, because the names are easier to read, and the values can change in the future. You need the values only for a [script language](../directive/language) other than JavaScript and VBScript.

To combine two or more flags, write `|` between them in JavaScript, or `Or` in VBScript.

| Constant | Value | Pages |
| --- | --- | --- |
| eeAdjacentOnly | 131072 | [`Document.DeleteDuplicates`](../document/delete_duplicates) |
| eeAlt | 16 | [`KeyboardItem.Flags`](../keyboard_item/flags), [`KeyboardList.Add`](../keyboard_list/add) |
| eeAlwaysQuote | 2 | [`Document.InsertColumn`](../document/insertcolumn), [`Document.SetCell`](../document/setcell), [`Document.SetColumn`](../document/setcolumn) |
| eeAutoQuote | 0 | [`Document.InsertColumn`](../document/insertcolumn), [`Document.SetCell`](../document/setcell), [`Document.SetColumn`](../document/setcolumn) |
| eeBookmark | 2097152 | [`Document.DeleteDuplicates`](../document/delete_duplicates) |
| eeCaseCapitalize | 3 | [`Selection.ChangeCase`](../selection/selection_changecase) |
| eeCaseLowerCase | 1 | [`Selection.ChangeCase`](../selection/selection_changecase) |
| eeCaseUpperCase | 2 | [`Selection.ChangeCase`](../selection/selection_changecase) |
| eeCellDontCheckDelimiter | 16 | [`Document.GetColumn`](../document/getcolumn) |
| eeCellIncludeNone | 0 | [`Document.GetCell`](../document/getcell), [`Document.GetColumn`](../document/getcolumn) |
| eeCellIncludeQuotes | 1 | [`Document.GetCell`](../document/getcell), [`Document.GetColumn`](../document/getcolumn) |
| eeCellIncludeQuotesAndDelimiter | 2 | [`Document.GetCell`](../document/getcell), [`Document.GetColumn`](../document/getcolumn) |
| eeColorAutoMarker | 47 | [`DisplayList.Item`](../display_list/item) |
| eeColorBookmark | 59 | [`DisplayList.Item`](../display_list/item) |
| eeColorBraces | 12 | [`DisplayList.Item`](../display_list/item) |
| eeColorCellBorder | 79 | [`DisplayList.Item`](../display_list/item) |
| eeColorCellText | 78 | [`DisplayList.Item`](../display_list/item) |
| eeColorComment | 10 | [`DisplayList.Item`](../display_list/item) |
| eeColorCompareAdded | 32 | [`DisplayList.Item`](../display_list/item) |
| eeColorCompareBlank | 34 | [`DisplayList.Item`](../display_list/item) |
| eeColorCompareChange | 30 | [`DisplayList.Item`](../display_list/item) |
| eeColorCompareChar | 31 | [`DisplayList.Item`](../display_list/item) |
| eeColorCompareDeleted | 33 | [`DisplayList.Item`](../display_list/item) |
| eeColorCurrentLine | 3 | [`DisplayList.Item`](../display_list/item) |
| eeColorCursorLine | 25 | [`DisplayList.Item`](../display_list/item) |
| eeColorDoubleQuotes | 9 | [`DisplayList.Item`](../display_list/item) |
| eeColorEvenLines | 100 | [`DisplayList.Item`](../display_list/item) |
| eeColorFilter | 74 | [`DisplayList.Item`](../display_list/item) |
| eeColorFilterSeparator | 80 | [`DisplayList.Item`](../display_list/item) |
| eeColorHeadings | 72 | [`DisplayList.Item`](../display_list/item) |
| eeColorHexColor | 87 | [`DisplayList.Item`](../display_list/item) |
| eeColorHexSel | 38 | [`DisplayList.Item`](../display_list/item) |
| eeColorHighlight1 | 14 | [`DisplayList.Item`](../display_list/item) |
| eeColorHighlight10 | 23 | [`DisplayList.Item`](../display_list/item) |
| eeColorHighlight2 | 15 | [`DisplayList.Item`](../display_list/item) |
| eeColorHighlight3 | 16 | [`DisplayList.Item`](../display_list/item) |
| eeColorHighlight4 | 17 | [`DisplayList.Item`](../display_list/item) |
| eeColorHighlight5 | 18 | [`DisplayList.Item`](../display_list/item) |
| eeColorHighlight6 | 19 | [`DisplayList.Item`](../display_list/item) |
| eeColorHighlight7 | 20 | [`DisplayList.Item`](../display_list/item) |
| eeColorHighlight8 | 21 | [`DisplayList.Item`](../display_list/item) |
| eeColorHighlight9 | 22 | [`DisplayList.Item`](../display_list/item) |
| eeColorHorzGrid | 40 | [`DisplayList.Item`](../display_list/item) |
| eeColorHtmlCharRef | 45 | [`DisplayList.Item`](../display_list/item) |
| eeColorIndentGuides | 39 | [`DisplayList.Item`](../display_list/item) |
| eeColorIndicatorBookmark | 63 | [`DisplayList.Item`](../display_list/item) |
| eeColorIndicatorModified | 61 | [`DisplayList.Item`](../display_list/item) |
| eeColorIndicatorSaved | 62 | [`DisplayList.Item`](../display_list/item) |
| eeColorInsideTag | 13 | [`DisplayList.Item`](../display_list/item) |
| eeColorInvalidCharacters | 101 | [`DisplayList.Item`](../display_list/item) |
| eeColorLineNumberCurr | 93 | [`DisplayList.Item`](../display_list/item) |
| eeColorLineNumberHovered | 89 | [`DisplayList.Item`](../display_list/item) |
| eeColorLineNumberLines | 42 | [`DisplayList.Item`](../display_list/item) |
| eeColorLineNumbers | 27 | [`DisplayList.Item`](../display_list/item) |
| eeColorLineNumberSel | 91 | [`DisplayList.Item`](../display_list/item) |
| eeColorLinkIdVisited | 76 | [`DisplayList.Item`](../display_list/item) |
| eeColorLinkIpv4 | 83 | [`DisplayList.Item`](../display_list/item) |
| eeColorLinkIpv4Visited | 84 | [`DisplayList.Item`](../display_list/item) |
| eeColorLinkIpv6 | 85 | [`DisplayList.Item`](../display_list/item) |
| eeColorLinkIpv6Visited | 86 | [`DisplayList.Item`](../display_list/item) |
| eeColorLinkTagVisited | 77 | [`DisplayList.Item`](../display_list/item) |
| eeColorLinkUrlVisited | 75 | [`DisplayList.Item`](../display_list/item) |
| eeColorMailTo | 6 | [`DisplayList.Item`](../display_list/item) |
| eeColorMarker1 | 48 | [`DisplayList.Item`](../display_list/item) |
| eeColorMarker10 | 57 | [`DisplayList.Item`](../display_list/item) |
| eeColorMarker2 | 49 | [`DisplayList.Item`](../display_list/item) |
| eeColorMarker3 | 50 | [`DisplayList.Item`](../display_list/item) |
| eeColorMarker4 | 51 | [`DisplayList.Item`](../display_list/item) |
| eeColorMarker5 | 52 | [`DisplayList.Item`](../display_list/item) |
| eeColorMarker6 | 53 | [`DisplayList.Item`](../display_list/item) |
| eeColorMarker7 | 54 | [`DisplayList.Item`](../display_list/item) |
| eeColorMarker8 | 55 | [`DisplayList.Item`](../display_list/item) |
| eeColorMarker9 | 56 | [`DisplayList.Item`](../display_list/item) |
| eeColorMarkerBookmark | 66 | [`DisplayList.Item`](../display_list/item) |
| eeColorMarkerCompareAdded | 70 | [`DisplayList.Item`](../display_list/item) |
| eeColorMarkerCompareChange | 69 | [`DisplayList.Item`](../display_list/item) |
| eeColorMarkerCompareDeleted | 71 | [`DisplayList.Item`](../display_list/item) |
| eeColorMarkerCursor | 68 | [`DisplayList.Item`](../display_list/item) |
| eeColorMarkerFound | 67 | [`DisplayList.Item`](../display_list/item) |
| eeColorMarkerModified | 64 | [`DisplayList.Item`](../display_list/item) |
| eeColorMarkerSaved | 65 | [`DisplayList.Item`](../display_list/item) |
| eeColorMatchingTag | 58 | [`DisplayList.Item`](../display_list/item) |
| eeColorMinimapBackground | 81 | [`DisplayList.Item`](../display_list/item) |
| eeColorMinimapView | 82 | [`DisplayList.Item`](../display_list/item) |
| eeColorMultiSelection | 96 | [`DisplayList.Item`](../display_list/item) |
| eeColorNormal | 1 | [`DisplayList.Item`](../display_list/item) |
| eeColorOpenFilter | 95 | [`DisplayList.Item`](../display_list/item) |
| eeColorOutline | 41 | [`DisplayList.Item`](../display_list/item) |
| eeColorOutside | 29 | [`DisplayList.Item`](../display_list/item) |
| eeColorPageBreak | 26 | [`DisplayList.Item`](../display_list/item) |
| eeColorQuote | 4 | [`DisplayList.Item`](../display_list/item) |
| eeColorReturn | 24 | [`DisplayList.Item`](../display_list/item) |
| eeColorRgbColor | 88 | [`DisplayList.Item`](../display_list/item) |
| eeColorRuler | 28 | [`DisplayList.Item`](../display_list/item) |
| eeColorRulerCurr | 94 | [`DisplayList.Item`](../display_list/item) |
| eeColorRulerHovered | 90 | [`DisplayList.Item`](../display_list/item) |
| eeColorRulerLines | 43 | [`DisplayList.Item`](../display_list/item) |
| eeColorRulerSel | 92 | [`DisplayList.Item`](../display_list/item) |
| eeColorScript | 11 | [`DisplayList.Item`](../display_list/item) |
| eeColorSearchSel | 73 | [`DisplayList.Item`](../display_list/item) |
| eeColorSelection | 2 | [`DisplayList.Item`](../display_list/item) |
| eeColorSingleQuotes | 8 | [`DisplayList.Item`](../display_list/item) |
| eeColorSpell | 35 | [`DisplayList.Item`](../display_list/item) |
| eeColorTag | 7 | [`DisplayList.Item`](../display_list/item) |
| eeColorUcn | 46 | [`DisplayList.Item`](../display_list/item) |
| eeColorUnicode | 36 | [`DisplayList.Item`](../display_list/item) |
| eeColorURL | 5 | [`DisplayList.Item`](../display_list/item) |
| eeColorUserDefinedGuides | 60 | [`DisplayList.Item`](../display_list/item) |
| eeColorValidatorError | 97 | [`DisplayList.Item`](../display_list/item) |
| eeColorValidatorMessage | 99 | [`DisplayList.Item`](../display_list/item) |
| eeColorValidatorWarning | 98 | [`DisplayList.Item`](../display_list/item) |
| eeColorVerticalSel | 37 | [`DisplayList.Item`](../display_list/item) |
| eeColorVerticalSeparator | 44 | [`DisplayList.Item`](../display_list/item) |
| eeColumnCoalesce | 3 | [`Document.CombineColumns`](../document/combinecolumns) |
| eeColumnConcat | 2 | [`Document.CombineColumns`](../document/combinecolumns) |
| eeColumnCopy | 1 | [`Document.MoveColumn`](../document/movecolumn) |
| eeColumnMove | 0 | [`Document.MoveColumn`](../document/movecolumn) |
| eeCombineLinesIgnoreCase | 256 | [`Document.CombineLines`](../document/combine_lines), [`Document.CombineColumns`](../document/combinecolumns) |
| eeCommandLinks | 2 | [`PopupMenu.MsgBox`](../popupmenu/msgbox) |
| eeCompareGenerateReport | 2097152 | [`Editor.Compare`](../editor/compare) |
| eeCompareOpenReport | 4194304 | [`Editor.Compare`](../editor/compare) |
| eeCompareQuality1 | 16777216 | [`Editor.Compare`](../editor/compare) |
| eeCompareQuality2 | 33554432 | [`Editor.Compare`](../editor/compare) |
| eeCompareQuality3 | 50331648 | [`Editor.Compare`](../editor/compare) |
| eeCompareQuality4 | 67108864 | [`Editor.Compare`](../editor/compare) |
| eeCompareQuality5 | 83886080 | [`Editor.Compare`](../editor/compare) |
| eeCompareQuick | 536870912 | [`Editor.Compare`](../editor/compare) |
| eeCompareQuiet | 131072 | [`Editor.Compare`](../editor/compare) |
| eeCompareReport3Col | 268435456 | [`Editor.Compare`](../editor/compare) |
| eeCompareReportDiffOnly | 8388608 | [`Editor.Compare`](../editor/compare) |
| eeCompareReset | 524288 | [`Editor.Compare`](../editor/compare) |
| eeCompareResetAfter | 1048576 | [`Editor.Compare`](../editor/compare) |
| eeCompareRestorePos | 65536 | [`Editor.Compare`](../editor/compare) |
| eeCompareSplitVert | 6144 | [`Editor.Compare`](../editor/compare) |
| eeCompareSplitViewOnly | 134217728 | [`Editor.Compare`](../editor/compare) |
| eeCompareSwitchNoWrap | 8192 | [`Editor.Compare`](../editor/compare) |
| eeCompareSyncCaret | 1024 | [`Editor.Compare`](../editor/compare) |
| eeCompareSyncScrollHorz | 512 | [`Editor.Compare`](../editor/compare) |
| eeCompareSyncScrollOnly | 262144 | [`Editor.Compare`](../editor/compare) |
| eeCompareSyncScrollVert | 256 | [`Editor.Compare`](../editor/compare) |
| eeCompareTileHorz | 4096 | [`Editor.Compare`](../editor/compare) |
| eeCompareTileVert | 2048 | [`Editor.Compare`](../editor/compare) |
| eeCopyNL | 2 | [`Selection.Paste`](../selection/selection_paste) |
| eeCopyQuotes | 1 | [`Selection.Copy`](../selection/selection_copy), [`Selection.Paste`](../selection/selection_paste) |
| eeCopySystemDefault | 4 | [`Selection.Paste`](../selection/selection_paste) |
| eeCopyUnicode | 0 | [`Selection.Copy`](../selection/selection_copy), [`Selection.Paste`](../selection/selection_paste) |
| eeCrAndLf | 0 | [`Document.NewlineCode`](../document/newline_code), [`FileNewProp.ReturnMethod`](../file_new_prop/return_method) |
| eeCrOnly | 1 | [`Document.NewlineCode`](../document/newline_code), [`FileNewProp.ReturnMethod`](../file_new_prop/return_method) |
| eeCsvAbort | 4 | [`Document.ValidateCsv`](../document/validatecsv) |
| eeCsvAdjusted | 1 | [`Document.ValidateCsv`](../document/validatecsv) |
| eeCsvDiscardUndo | 2 | [`Document.ConvertCsv`](../document/convert_csv) |
| eeCsvHalfWidth | 1 | [`Document.ConvertCsv`](../document/convert_csv) |
| eeCsvInconsistentColumns | 16 | [`Document.ValidateCsv`](../document/validatecsv) |
| eeCsvInvalidQuotes | 8 | [`Document.ValidateCsv`](../document/validatecsv) |
| eeCsvNLEmbedded | 2 | [`Document.ValidateCsv`](../document/validatecsv) |
| eeCsvNotCsv | 32 | [`Document.ValidateCsv`](../document/validatecsv) |
| eeCsvPromptInvalid | 8 | [`Document.ConvertCsv`](../document/convert_csv) |
| eeCsvTruncateUnfit | 4 | [`Document.ConvertCsv`](../document/convert_csv) |
| eeCtrl | 8 | [`KeyboardItem.Flags`](../keyboard_item/flags), [`KeyboardList.Add`](../keyboard_list/add) |
| eeDateDateTime | 2 | [`Selection.InsertDate`](../selection/selection_insertdate) |
| eeDateTimeDate | 1 | [`Selection.InsertDate`](../selection/selection_insertdate) |
| eeDiff | 536870915 | [`Editor.Compare`](../editor/compare) |
| eeDontDiscardExtra | 256 | [`Document.SplitColumn`](../document/split_column) |
| eeDontQuote | 1 | [`Document.InsertColumn`](../document/insertcolumn), [`Document.SetCell`](../document/setcell), [`Document.SetColumn`](../document/setcolumn) |
| eeDontUseDiskMode | 8 | [`Editor.OpenFile`](../editor/editor_openfile) |
| eeEncodingBinary | 65539 | [Encoding Constants](const_encoding) |
| eeEncodingHex | 65540 | [Encoding Constants](const_encoding) |
| eeEncodingSystemDefault | 65536 | [Encoding Constants](const_encoding) |
| eeEncodingUnicode | 65537 | [Encoding Constants](const_encoding) |
| eeEncodingUnicodeBigendian | 65538 | [Encoding Constants](const_encoding) |
| eeEncodingUTF7 | 65000 | [Encoding Constants](const_encoding) |
| eeEncodingUTF8 | 65001 | [Encoding Constants](const_encoding) |
| eeExFilterBegin | 16384 | [`Document.Filter`](../document/filter), [`Filter.ExFlags`](../filter/exflags), [`Filters.Add`](../filters/add), [`Filters.AddFind`](../filters/add_find) |
| eeExFilterEnd | 32768 | [`Document.Filter`](../document/filter), [`Filter.ExFlags`](../filter/exflags), [`Filters.Add`](../filters/add), [`Filters.AddFind`](../filters/add_find) |
| eeExFindBOL | 33554432 | [`Selection.BatchFind`](../selection/batch_find), [`Selection.BatchReplace`](../selection/batch_replace), [`Selection.Find`](../selection/selection_find), [`Selection.Replace`](../selection/selection_replace) |
| eeExFindBookmarkedOnly | 1024 | [`Document.Filter`](../document/filter), [`Filter.ExFlags`](../filter/exflags), [`Filters.Add`](../filters/add), [`Filters.AddFind`](../filters/add_find) |
| eeExFindCountFrequency | 524288 | [`Editor.BatchFindInFiles`](../editor/editor_batchfindinfiles), [`Editor.FindInFiles`](../editor/editor_findinfiles), [`Selection.BatchFind`](../selection/batch_find), [`Selection.Find`](../selection/selection_find) |
| eeExFindCrLf | 256 | [`Document.Filter`](../document/filter), [`Filter.ExFlags`](../filter/exflags), [`Filters.Add`](../filters/add), [`Filters.AddFind`](../filters/add_find) |
| eeExFindCrOnly | 64 | [`Document.Filter`](../document/filter), [`Filter.ExFlags`](../filter/exflags), [`Filters.Add`](../filters/add), [`Filters.AddFind`](../filters/add_find) |
| eeExFindEOL | 67108864 | [`Selection.BatchFind`](../selection/batch_find), [`Selection.BatchReplace`](../selection/batch_replace), [`Selection.Find`](../selection/selection_find), [`Selection.Replace`](../selection/selection_replace) |
| eeExFindFuzzy | 65536 | [`Document.Filter`](../document/filter), [`Editor.FindInFiles`](../editor/editor_findinfiles), [`Editor.ReplaceInFiles`](../editor/editor_replaceinfiles), [`Filter.ExFlags`](../filter/exflags), [`Filters.Add`](../filters/add), [`Filters.AddFind`](../filters/add_find), [`Filters.AddReplace`](../filters/add_replace), [`Selection.Find`](../selection/selection_find), [`Selection.Replace`](../selection/selection_replace) |
| eeExFindInsertColumn | 16 | [`Selection.BatchReplace`](../selection/batch_replace), [`Selection.Replace`](../selection/selection_replace) |
| eeExFindLfOnly | 128 | [`Document.Filter`](../document/filter), [`Filter.ExFlags`](../filter/exflags), [`Filters.Add`](../filters/add), [`Filters.AddFind`](../filters/add_find) |
| eeExFindLinkFile | 2097152 | [`Document.Filter`](../document/filter), [`Filter.ExFlags`](../filter/exflags), [`Filters.Add`](../filters/add), [`Filters.AddFind`](../filters/add_find), [`Filters.AddReplace`](../filters/add_replace) |
| eeExFindLookaround | 8388608 | [`Selection.BatchFind`](../selection/batch_find), [`Selection.BatchReplace`](../selection/batch_replace), [`Selection.Find`](../selection/selection_find), [`Selection.Replace`](../selection/selection_replace) |
| eeExFindMatchNL | 32 | [`Document.Filter`](../document/filter), [`Filter.ExFlags`](../filter/exflags), [`Filters.Add`](../filters/add), [`Filters.AddFind`](../filters/add_find) |
| eeExFindMulti | 1048576 | [`Editor.BatchFindInFiles`](../editor/editor_batchfindinfiles), [`Editor.BatchReplaceInFiles`](../editor/editor_batchreplaceinfiles), [`Selection.BatchReplace`](../selection/batch_replace) |
| eeExFindNLOthers | 512 | [`Document.Filter`](../document/filter), [`Filter.ExFlags`](../filter/exflags), [`Filters.Add`](../filters/add), [`Filters.AddFind`](../filters/add_find) |
| eeExFindNoOverlap | 4194304 | [`Selection.Find`](../selection/selection_find), [`Selection.Replace`](../selection/selection_replace) |
| eeExFindNumberRange | 4096 | [`Document.Filter`](../document/filter), [`Editor.FindInFiles`](../editor/editor_findinfiles), [`Editor.ReplaceInFiles`](../editor/editor_replaceinfiles), [`Filter.ExFlags`](../filter/exflags), [`Filters.Add`](../filters/add), [`Filters.AddFind`](../filters/add_find), [`Filters.AddReplace`](../filters/add_replace), [`Selection.Find`](../selection/selection_find), [`Selection.Replace`](../selection/selection_replace) |
| eeExFindOutputEncoding | 8192 | [`Editor.BatchFindInFiles`](../editor/editor_batchfindinfiles), [`Editor.FindInFiles`](../editor/editor_findinfiles) |
| eeExFindRegexBoost | 2 | [`Editor.BatchFindInFiles`](../editor/editor_batchfindinfiles), [`Editor.BatchReplaceInFiles`](../editor/editor_batchreplaceinfiles), [`Editor.FindInFiles`](../editor/editor_findinfiles), [`Editor.ReplaceInFiles`](../editor/editor_replaceinfiles), [`Regex.Engine`](../regex/engine), [`Selection.BatchFind`](../selection/batch_find), [`Selection.BatchReplace`](../selection/batch_replace), [`Selection.Find`](../selection/selection_find), [`Selection.Replace`](../selection/selection_replace) |
| eeExFindRegexOnigmo | 4 | [`Editor.BatchFindInFiles`](../editor/editor_batchfindinfiles), [`Editor.BatchReplaceInFiles`](../editor/editor_batchreplaceinfiles), [`Editor.FindInFiles`](../editor/editor_findinfiles), [`Editor.ReplaceInFiles`](../editor/editor_replaceinfiles), [`Regex.Engine`](../regex/engine), [`Selection.BatchFind`](../selection/batch_find), [`Selection.BatchReplace`](../selection/batch_replace), [`Selection.Find`](../selection/selection_find), [`Selection.Replace`](../selection/selection_replace) |
| eeExFindRegexOnigmoPerl | 6 | [`Editor.BatchFindInFiles`](../editor/editor_batchfindinfiles), [`Editor.BatchReplaceInFiles`](../editor/editor_batchreplaceinfiles), [`Editor.FindInFiles`](../editor/editor_findinfiles), [`Editor.ReplaceInFiles`](../editor/editor_replaceinfiles), [`Regex.Engine`](../regex/engine), [`Selection.BatchFind`](../selection/batch_find), [`Selection.BatchReplace`](../selection/batch_replace), [`Selection.Find`](../selection/selection_find), [`Selection.Replace`](../selection/selection_replace) |
| eeExFindSeparateCRLF | 1 | [`Editor.FindInFiles`](../editor/editor_findinfiles), [`Editor.ReplaceInFiles`](../editor/editor_replaceinfiles), [`Selection.BatchFind`](../selection/batch_find), [`Selection.BatchReplace`](../selection/batch_replace), [`Selection.Find`](../selection/selection_find), [`Selection.Replace`](../selection/selection_replace) |
| eeExFindUnbookmarkedOnly | 2048 | [`Document.Filter`](../document/filter), [`Filter.ExFlags`](../filter/exflags), [`Filters.Add`](../filters/add), [`Filters.AddFind`](../filters/add_find) |
| eeFileDialogCreatePrompt | 8192 | [`Editor.FileDialog`](../editor/filedialog) |
| eeFileDialogDontAddToRecent | 33554432 | [`Editor.FileDialog`](../editor/filedialog) |
| eeFileDialogFileMustExist | 4096 | [`Editor.FileDialog`](../editor/filedialog) |
| eeFileDialogNoChangeDir | 8 | [`Editor.FileDialog`](../editor/filedialog) |
| eeFileDialogNoDereferenceLinks | 1048576 | [`Editor.FileDialog`](../editor/filedialog) |
| eeFileDialogNoNetworkButton | 131072 | [`Editor.FileDialog`](../editor/filedialog) |
| eeFileDialogNoReadOnlyReturn | 32768 | [`Editor.FileDialog`](../editor/filedialog) |
| eeFileDialogNoTestFileCreate | 65536 | [`Editor.FileDialog`](../editor/filedialog) |
| eeFileDialogNoValidate | 256 | [`Editor.FileDialog`](../editor/filedialog) |
| eeFileDialogOpen | 1 | [`Editor.FileDialog`](../editor/filedialog) |
| eeFileDialogOverwritePrompt | 2 | [`Editor.FileDialog`](../editor/filedialog) |
| eeFileDialogPathMustExist | 2048 | [`Editor.FileDialog`](../editor/filedialog) |
| eeFileDialogSaveAs | 2 | [`Editor.FileDialog`](../editor/filedialog) |
| eeFileDialogShareAware | 16384 | [`Editor.FileDialog`](../editor/filedialog) |
| eeFillCopy | 1 | [`Document.AutoFill`](../document/autofill) |
| eeFillDefault | 0 | [`Document.AutoFill`](../document/autofill) |
| eeFillDontOverwrite | 256 | [`Document.AutoFill`](../document/autofill) |
| eeFillExpandSelection | 1024 | [`Document.AutoFill`](../document/autofill) |
| eeFillRepeat | 512 | [`Document.AutoFill`](../document/autofill) |
| eeFillSeries | 2 | [`Document.AutoFill`](../document/autofill) |
| eeFindAround | 128 | [`Selection.BatchFind`](../selection/batch_find), [`Selection.Find`](../selection/selection_find), [`Selection.Replace`](../selection/selection_replace) |
| eeFindBookmark | 1048576 | [`Selection.BatchFind`](../selection/batch_find), [`Selection.Find`](../selection/selection_find) |
| eeFindContinue | 4096 | [`Document.Filter`](../document/filter) |
| eeFindCount | 524288 | [`Selection.BatchFind`](../selection/batch_find), [`Selection.Find`](../selection/selection_find) |
| eeFindExtract | 134217728 | [`Selection.BatchFind`](../selection/batch_find), [`Selection.BatchReplace`](../selection/batch_replace), [`Selection.Find`](../selection/selection_find), [`Selection.Replace`](../selection/selection_replace) |
| eeFindFileAndLine | 2147483648 | [`Selection.BatchFind`](../selection/batch_find), [`Selection.Find`](../selection/selection_find) |
| eeFindFileAndMatched | 8390656 | [`Editor.BatchFindInFiles`](../editor/editor_batchfindinfiles), [`Editor.FindInFiles`](../editor/editor_findinfiles) |
| eeFindFileLineAndMatched | 8388608 | [`Editor.BatchFindInFiles`](../editor/editor_batchfindinfiles), [`Editor.FindInFiles`](../editor/editor_findinfiles) |
| eeFindFileLineTruncated | 32768 | [`Editor.BatchFindInFiles`](../editor/editor_batchfindinfiles), [`Editor.FindInFiles`](../editor/editor_findinfiles) |
| eeFindFileNamesOnly | 2048 | [`Editor.BatchFindInFiles`](../editor/editor_batchfindinfiles), [`Editor.FindInFiles`](../editor/editor_findinfiles), [`Selection.BatchFind`](../selection/batch_find), [`Selection.Find`](../selection/selection_find) |
| eeFindKeepPrevious | 8192 | [`Document.Filter`](../document/filter) |
| eeFindLineOnly | 33554432 | [`Editor.BatchFindInFiles`](../editor/editor_batchfindinfiles), [`Editor.FindInFiles`](../editor/editor_findinfiles), [`Selection.BatchFind`](../selection/batch_find), [`Selection.Find`](../selection/selection_find) |
| eeFindLogicalOr | 1024 | [`Document.Filter`](../document/filter), [`Filter.Flags`](../filter/flags), [`Filters.Add`](../filters/add), [`Filters.AddFind`](../filters/add_find) |
| eeFindMatchDotNL | 65536 | [`Selection.BatchFind`](../selection/batch_find), [`Selection.BatchReplace`](../selection/batch_replace), [`Selection.Find`](../selection/selection_find), [`Selection.Replace`](../selection/selection_replace) |
| eeFindMatchedOnly | 33556480 | [`Editor.BatchFindInFiles`](../editor/editor_batchfindinfiles), [`Editor.FindInFiles`](../editor/editor_findinfiles), [`Selection.BatchFind`](../selection/batch_find), [`Selection.Find`](../selection/selection_find) |
| eeFindNegative | 1073741824 | [`Document.Filter`](../document/filter), [`Filter.Flags`](../filter/flags), [`Filters.Add`](../filters/add), [`Filters.AddFind`](../filters/add_find) |
| eeFindNext | 1 | [`Selection.BatchFind`](../selection/batch_find), [`Selection.Find`](../selection/selection_find) |
| eeFindOpenDirect | 268435456 | [`Editor.BatchFindInFiles`](../editor/editor_batchfindinfiles), [`Editor.FindInFiles`](../editor/editor_findinfiles) |
| eeFindOpenFilter | 285212672 | [`Editor.BatchFindInFiles`](../editor/editor_batchfindinfiles), [`Editor.FindInFiles`](../editor/editor_findinfiles) |
| eeFindOutput | 16777216 | [`Editor.BatchFindInFiles`](../editor/editor_batchfindinfiles), [`Editor.FindInFiles`](../editor/editor_findinfiles), [`Selection.BatchFind`](../selection/batch_find), [`Selection.BatchReplace`](../selection/batch_replace), [`Selection.Find`](../selection/selection_find), [`Selection.Replace`](../selection/selection_replace) |
| eeFindPrevious | 0 | [`Selection.BatchFind`](../selection/batch_find), [`Selection.Find`](../selection/selection_find) |
| eeFindRecursive | 1024 | [`Editor.BatchFindInFiles`](../editor/editor_batchfindinfiles), [`Editor.BatchReplaceInFiles`](../editor/editor_batchreplaceinfiles), [`Editor.FindInFiles`](../editor/editor_findinfiles), [`Editor.ReplaceInFiles`](../editor/editor_replaceinfiles) |
| eeFindRemoveLast | 16384 | [`Document.Filter`](../document/filter) |
| eeFindRepeatNext | 0 | [`Selection.FindRepeat`](../selection/selection_findrepeat) |
| eeFindRepeatPrevious | 1 | [`Selection.FindRepeat`](../selection/selection_findrepeat) |
| eeFindRepeatWord | 2 | [`Selection.FindRepeat`](../selection/selection_findrepeat) |
| eeFindReplaceCase | 2 | [`Document.Filter`](../document/filter), [`Editor.FindInFiles`](../editor/editor_findinfiles), [`Editor.ReplaceInFiles`](../editor/editor_replaceinfiles), [`Filter.Flags`](../filter/flags), [`Filters.Add`](../filters/add), [`Filters.AddFind`](../filters/add_find), [`Filters.AddReplace`](../filters/add_replace), [`Selection.ExtractFrequent`](../selection/extract_frequent), [`Selection.Find`](../selection/selection_find), [`Selection.Replace`](../selection/selection_replace) |
| eeFindReplaceEmbeddedNL | 536870912 | [`Selection.BatchFind`](../selection/batch_find), [`Selection.BatchReplace`](../selection/batch_replace), [`Selection.Find`](../selection/selection_find), [`Selection.Replace`](../selection/selection_replace) |
| eeFindReplaceEscSeq | 4 | [`Document.Filter`](../document/filter), [`Editor.FindInFiles`](../editor/editor_findinfiles), [`Editor.ReplaceInFiles`](../editor/editor_replaceinfiles), [`Filter.Flags`](../filter/flags), [`Filters.Add`](../filters/add), [`Filters.AddFind`](../filters/add_find), [`Filters.AddReplace`](../filters/add_replace), [`Selection.Find`](../selection/selection_find), [`Selection.Replace`](../selection/selection_replace) |
| eeFindReplaceIgnoreFiles | 16384 | [`Editor.BatchFindInFiles`](../editor/editor_batchfindinfiles), [`Editor.BatchReplaceInFiles`](../editor/editor_batchreplaceinfiles), [`Editor.FindInFiles`](../editor/editor_findinfiles), [`Editor.ReplaceInFiles`](../editor/editor_replaceinfiles) |
| eeFindReplaceOnlyWord | 64 | [`Document.Filter`](../document/filter), [`Editor.FindInFiles`](../editor/editor_findinfiles), [`Editor.ReplaceInFiles`](../editor/editor_replaceinfiles), [`Filter.Flags`](../filter/flags), [`Filters.Add`](../filters/add), [`Filters.AddFind`](../filters/add_find), [`Filters.AddReplace`](../filters/add_replace), [`Selection.Find`](../selection/selection_find), [`Selection.Replace`](../selection/selection_replace) |
| eeFindReplaceOpenDoc | 32768 | [`Selection.BatchFind`](../selection/batch_find), [`Selection.BatchReplace`](../selection/batch_replace), [`Selection.ExtractFrequent`](../selection/extract_frequent), [`Selection.Find`](../selection/selection_find), [`Selection.Replace`](../selection/selection_replace) |
| eeFindReplaceQuiet | 32 | [`Selection.BatchFind`](../selection/batch_find), [`Selection.BatchReplace`](../selection/batch_replace), [`Selection.Find`](../selection/selection_find), [`Selection.Replace`](../selection/selection_replace) |
| eeFindReplaceRegExp | 256 | [`Document.Filter`](../document/filter), [`Editor.FindInFiles`](../editor/editor_findinfiles), [`Editor.ReplaceInFiles`](../editor/editor_replaceinfiles), [`Filter.Flags`](../filter/flags), [`Filters.Add`](../filters/add), [`Filters.AddFind`](../filters/add_find), [`Filters.AddReplace`](../filters/add_replace), [`Selection.Find`](../selection/selection_find), [`Selection.Replace`](../selection/selection_replace) |
| eeFindReplaceSelOnly | 8 | [`Selection.BatchFind`](../selection/batch_find), [`Selection.BatchReplace`](../selection/batch_replace), [`Selection.ExtractFrequent`](../selection/extract_frequent), [`Selection.Find`](../selection/selection_find), [`Selection.Replace`](../selection/selection_replace) |
| eeFindSaveHistory | 67108864 | [`Editor.FindInFiles`](../editor/editor_findinfiles), [`Editor.ReplaceInFiles`](../editor/editor_replaceinfiles), [`Selection.Find`](../selection/selection_find), [`Selection.Replace`](../selection/selection_replace) |
| eeFindSelectAll | 2097152 | [`Selection.BatchFind`](../selection/batch_find), [`Selection.Find`](../selection/selection_find) |
| eeFindWholeString | 4194304 | [`Document.Filter`](../document/filter), [`Filter.Flags`](../filter/flags), [`Filters.Add`](../filters/add), [`Filters.AddFind`](../filters/add_find) |
| eeFlashFill | 4 | [`Document.AutoFill`](../document/autofill) |
| eeFontArabic | 2 | [`FontList.Item`](../font_list/item) |
| eeFontBaltic | 3 | [`FontList.Item`](../font_list/item) |
| eeFontCategoryArabic | 1 | [`Document.FontCategory`](../document/document_fontcategory) |
| eeFontCategoryBaltic | 2 | [`Document.FontCategory`](../document/document_fontcategory) |
| eeFontCategoryCentralEuropean | 3 | [`Document.FontCategory`](../document/document_fontcategory) |
| eeFontCategoryChineseSimplified | 4 | [`Document.FontCategory`](../document/document_fontcategory) |
| eeFontCategoryChineseTraditional | 5 | [`Document.FontCategory`](../document/document_fontcategory) |
| eeFontCategoryCyrillic | 6 | [`Document.FontCategory`](../document/document_fontcategory) |
| eeFontCategoryDefault | 0 | [`Document.FontCategory`](../document/document_fontcategory) |
| eeFontCategoryGreek | 7 | [`Document.FontCategory`](../document/document_fontcategory) |
| eeFontCategoryHebrew | 8 | [`Document.FontCategory`](../document/document_fontcategory) |
| eeFontCategoryJapanese | 9 | [`Document.FontCategory`](../document/document_fontcategory) |
| eeFontCategoryKorean | 10 | [`Document.FontCategory`](../document/document_fontcategory) |
| eeFontCategoryOEM | 15 | [`Document.FontCategory`](../document/document_fontcategory) |
| eeFontCategoryThai | 11 | [`Document.FontCategory`](../document/document_fontcategory) |
| eeFontCategoryTurkish | 12 | [`Document.FontCategory`](../document/document_fontcategory) |
| eeFontCategoryVietnamese | 13 | [`Document.FontCategory`](../document/document_fontcategory) |
| eeFontCategoryWesternEuropean | 14 | [`Document.FontCategory`](../document/document_fontcategory) |
| eeFontCentralEuropean | 4 | [`FontList.Item`](../font_list/item) |
| eeFontCyrillic | 7 | [`FontList.Item`](../font_list/item) |
| eeFontGreek | 8 | [`FontList.Item`](../font_list/item) |
| eeFontHebrew | 9 | [`FontList.Item`](../font_list/item) |
| eeFontJapanese | 10 | [`FontList.Item`](../font_list/item) |
| eeFontKorean | 11 | [`FontList.Item`](../font_list/item) |
| eeFontNormal | 1 | [`FontList.Item`](../font_list/item) |
| eeFontOem | 16 | [`FontList.Item`](../font_list/item) |
| eeFontSimplifiedChinese | 5 | [`FontList.Item`](../font_list/item) |
| eeFontThai | 12 | [`FontList.Item`](../font_list/item) |
| eeFontTraditionalChinese | 6 | [`FontList.Item`](../font_list/item) |
| eeFontTurkish | 13 | [`FontList.Item`](../font_list/item) |
| eeFontVietnamese | 14 | [`FontList.Item`](../font_list/item) |
| eeFontWesternEuropean | 15 | [`FontList.Item`](../font_list/item) |
| eeFormatDeleteNL | 2 | [`Selection.Format`](../selection/selection_format) |
| eeFormatInsertNL | 1 | [`Selection.Format`](../selection/selection_format) |
| eeFormatJoinLines | 4 | [`Selection.Format`](../selection/selection_format) |
| eeFormatSplitLines | 3 | [`Selection.Format`](../selection/selection_format) |
| eeFreqTypeCells | 2 | [`Selection.ExtractFrequent`](../selection/extract_frequent) |
| eeFreqTypeEmail | 6 | [`Selection.ExtractFrequent`](../selection/extract_frequent) |
| eeFreqTypeIPv4 | 3 | [`Selection.ExtractFrequent`](../selection/extract_frequent) |
| eeFreqTypeIPv6 | 4 | [`Selection.ExtractFrequent`](../selection/extract_frequent) |
| eeFreqTypeLines | 0 | [`Selection.ExtractFrequent`](../selection/extract_frequent) |
| eeFreqTypeUri | 5 | [`Selection.ExtractFrequent`](../selection/extract_frequent) |
| eeFreqTypeWords | 1 | [`Selection.ExtractFrequent`](../selection/extract_frequent) |
| eeFuzzyIgnoreCombining | 1 | [`FuzzyOptions.Flags`](../fuzzy_options/flags) |
| eeFuzzyIgnoreEmoji | 32 | [`FuzzyOptions.Flags`](../fuzzy_options/flags) |
| eeFuzzyIgnoreKanaSize | 8 | [`FuzzyOptions.Flags`](../fuzzy_options/flags) |
| eeFuzzyIgnoreKanaType | 4 | [`FuzzyOptions.Flags`](../fuzzy_options/flags) |
| eeFuzzyIgnoreVS | 16 | [`FuzzyOptions.Flags`](../fuzzy_options/flags) |
| eeFuzzyIgnoreWidth | 2 | [`FuzzyOptions.Flags`](../fuzzy_options/flags) |
| eeFuzzyMatchSimilar | 16384 | [`FuzzyOptions.Flags`](../fuzzy_options/flags) |
| eeGetLineView | 4 | [`Document.GetLine`](../document/getline), [`Document.GetLines`](../document/getlines) |
| eeGetLineWithNewLines | 2 | [`Document.GetLine`](../document/getline) |
| eeHideStopMacro | 8 | [`PopupMenu.MsgBox`](../popupmenu/msgbox) |
| eeIconExclamation | 48 | [`PopupMenu.MsgBox`](../popupmenu/msgbox) |
| eeIconInformation | 64 | [`PopupMenu.MsgBox`](../popupmenu/msgbox) |
| eeIconStop | 16 | [`PopupMenu.MsgBox`](../popupmenu/msgbox) |
| eeIgnoreCases | 32 | [`Editor.Compare`](../editor/compare) |
| eeIgnoreComments | 128 | [`Editor.Compare`](../editor/compare) |
| eeIgnoreEmbeddedSpaces | 16 | [`Editor.Compare`](../editor/compare) |
| eeIgnoreEmptyCells | 8192 | [`Document.DeleteDuplicates`](../document/delete_duplicates) |
| eeIgnoreEmptyLines | 65536 | [`Document.DeleteDuplicates`](../document/delete_duplicates) |
| eeIgnoreEncodings | 32768 | [`Editor.Compare`](../editor/compare) |
| eeIgnoreLeadSpaces | 4 | [`Editor.Compare`](../editor/compare) |
| eeIgnoreNewlines | 64 | [`Editor.Compare`](../editor/compare) |
| eeIgnoreTrailingSpaces | 8 | [`Editor.Compare`](../editor/compare) |
| eeIncludeAll | 32768 | [`Document.DeleteDuplicates`](../document/delete_duplicates) |
| eeJoinContain | 256 | [`Editor.Join`](../editor/join) |
| eeJoinEndWith | 768 | [`Editor.Join`](../editor/join) |
| eeJoinFuzzy | 8192 | [`Editor.Join`](../editor/join) |
| eeJoinIgnoreHeadings1 | 64 | [`Editor.Join`](../editor/join) |
| eeJoinIgnoreHeadings2 | 128 | [`Editor.Join`](../editor/join) |
| eeJoinIncludeAll1 | 4 | [`Editor.Join`](../editor/join) |
| eeJoinIncludeAll2 | 8 | [`Editor.Join`](../editor/join) |
| eeJoinMatchCase | 16 | [`Editor.Join`](../editor/join) |
| eeJoinMatchSplitBoth | 1024 | [`Editor.Join`](../editor/join) |
| eeJoinMatchSplitOne | 1280 | [`Editor.Join`](../editor/join) |
| eeJoinSimpleMerge | 32 | [`Editor.Join`](../editor/join) |
| eeJoinStartWith | 512 | [`Editor.Join`](../editor/join) |
| eeJoinSwap | 32768 | [`Editor.Join`](../editor/join) |
| eeJoinUniqueKey1 | 1 | [`Editor.Join`](../editor/join) |
| eeJoinUniqueKey2 | 2 | [`Editor.Join`](../editor/join) |
| eeLfOnly | 2 | [`Document.NewlineCode`](../document/newline_code), [`FileNewProp.ReturnMethod`](../file_new_prop/return_method) |
| eeLineColumnLogicalA | 1 | [`GeneralProp.LineColumnMode`](../general_prop/line_column_mode) |
| eeLineColumnLogicalW | 2 | [`GeneralProp.LineColumnMode`](../general_prop/line_column_mode) |
| eeLineColumnTabA | 3 | [`GeneralProp.LineColumnMode`](../general_prop/line_column_mode) |
| eeLineColumnView | 0 | [`GeneralProp.LineColumnMode`](../general_prop/line_column_mode) |
| eeLineHomeText | 2 | [`Selection.StartOfLine`](../selection/selection_startofline) |
| eeLineLogical | 1 | [`Selection.EndOfLine`](../selection/selection_endofline), [`Selection.StartOfLine`](../selection/selection_startofline) |
| eeLineView | 0 | [`Selection.EndOfLine`](../selection/selection_endofline), [`Selection.StartOfLine`](../selection/selection_startofline) |
| eeMacroLangJScript | 16 | [`Editor.ExecuteMacro`](../editor/editor_executemacro) |
| eeMacroLangV8 | 48 | [`Editor.ExecuteMacro`](../editor/editor_executemacro) |
| eeMacroLangVBScript | 32 | [`Editor.ExecuteMacro`](../editor/editor_executemacro) |
| eeMacroSyncOnly | 512 | [`Editor.ExecuteMacro`](../editor/editor_executemacro) |
| eeMatched | 536870913 | [`Editor.Compare`](../editor/compare) |
| eeMatchedIgnored | 536870914 | [`Editor.Compare`](../editor/compare) |
| eeMenuChecked | 8 | [`PopupMenu.Add`](../popupmenu/add) |
| eeMenuGrayed | 1 | [`PopupMenu.Add`](../popupmenu/add) |
| eeMenuSeparator | 2048 | [`PopupMenu.Add`](../popupmenu/add) |
| eeModeBox | 3 | [`Selection.Mode`](../selection/selection_mode) |
| eeModeKeep | 64 | [`Selection.Mode`](../selection/selection_mode) |
| eeModeKeyboard | 16 | [`Selection.Mode`](../selection/selection_mode) |
| eeModeLine | 2 | [`Selection.Mode`](../selection/selection_mode) |
| eeModeMask | 15 | [`Selection.Mode`](../selection/selection_mode) |
| eeModeMulti | 128 | [`Selection.Mode`](../selection/selection_mode) |
| eeModeSelected | 32 | [`Selection.Mode`](../selection/selection_mode) |
| eeModeStream | 1 | [`Selection.Mode`](../selection/selection_mode) |
| eeNewlineMixed | 255 | [`Document.NewlineCode`](../document/newline_code) |
| eeNoHeadings | 1 | [`Selection.SelectColumn`](../selection/select_column) |
| eeNumBinary | 768 | [`Document.Numbering`](../document/numbering) |
| eeNumCapitalLetters | 2 | [`Document.Numbering`](../document/numbering) |
| eeNumHexadecimal | 256 | [`Document.Numbering`](../document/numbering) |
| eeNumOctal | 512 | [`Document.Numbering`](../document/numbering) |
| eeNumOther | 1024 | [`Document.Numbering`](../document/numbering) |
| eeNumRestartNumDiscontinuous | 16 | [`Document.Numbering`](../document/numbering) |
| eeNumRestartNumEmpty | 8 | [`Document.Numbering`](../document/numbering) |
| eeNumSkipEmptyLines | 4 | [`Document.Numbering`](../document/numbering) |
| eeOpenAllowNewWindow | 1 | [`Editor.OpenFile`](../editor/editor_openfile) |
| eeOpenDetectAll | 1048576 | [`Editor.BatchFindInFiles`](../editor/editor_batchfindinfiles), [`Editor.BatchReplaceInFiles`](../editor/editor_batchreplaceinfiles), [`Editor.FindInFiles`](../editor/editor_findinfiles), [`Editor.OpenFile`](../editor/editor_openfile), [`Editor.ReplaceInFiles`](../editor/editor_replaceinfiles), [`Selection.InsertFromFile`](../selection/selection_insertfromfile) |
| eeOpenDetectCharset | 524288 | [`Editor.BatchFindInFiles`](../editor/editor_batchfindinfiles), [`Editor.BatchReplaceInFiles`](../editor/editor_batchreplaceinfiles), [`Editor.FindInFiles`](../editor/editor_findinfiles), [`Editor.OpenFile`](../editor/editor_openfile), [`Editor.ReplaceInFiles`](../editor/editor_replaceinfiles), [`Selection.InsertFromFile`](../selection/selection_insertfromfile) |
| eeOpenDetectUnicode | 131072 | [`Editor.BatchFindInFiles`](../editor/editor_batchfindinfiles), [`Editor.BatchReplaceInFiles`](../editor/editor_batchreplaceinfiles), [`Editor.FindInFiles`](../editor/editor_findinfiles), [`Editor.OpenFile`](../editor/editor_openfile), [`Editor.ReplaceInFiles`](../editor/editor_replaceinfiles), [`Selection.InsertFromFile`](../selection/selection_insertfromfile) |
| eeOpenDetectUTF8 | 262144 | [`Editor.BatchFindInFiles`](../editor/editor_batchfindinfiles), [`Editor.BatchReplaceInFiles`](../editor/editor_batchreplaceinfiles), [`Editor.FindInFiles`](../editor/editor_findinfiles), [`Editor.OpenFile`](../editor/editor_openfile), [`Editor.ReplaceInFiles`](../editor/editor_replaceinfiles), [`Selection.InsertFromFile`](../selection/selection_insertfromfile) |
| eePivotTotalColumns | 8192 | [`Document.PivotTable`](../document/pivot_table) |
| eePivotTotalRows | 4096 | [`Document.PivotTable`](../document/pivot_table) |
| eePivotTypeAverage | 2 | [`Document.PivotTable`](../document/pivot_table) |
| eePivotTypeCount | 0 | [`Document.PivotTable`](../document/pivot_table) |
| eePivotTypeMax | 3 | [`Document.PivotTable`](../document/pivot_table) |
| eePivotTypeMin | 4 | [`Document.PivotTable`](../document/pivot_table) |
| eePivotTypeSum | 1 | [`Document.PivotTable`](../document/pivot_table) |
| eePluginAbsolutePath | 4 | [`Editor.ExecutePlugin`](../editor/editor_executeplugin) |
| eePluginExecuteCommand | 0 | [`Editor.ExecutePlugin`](../editor/editor_executeplugin) |
| eePluginQueryStatus | 2 | [`Editor.ExecutePlugin`](../editor/editor_executeplugin) |
| eePluginUserMessage | 1 | [`Editor.ExecutePlugin`](../editor/editor_executeplugin) |
| eePosCell | 3 | [`Selection.GetActivePointX`](../selection/selection_getactivepointx), [`Selection.GetAnchorPointX`](../selection/selection_getanchorpointx), [`Selection.GetBottomPointX`](../selection/selection_getbottompointx), [`Selection.GetTopPointX`](../selection/selection_gettoppointx) |
| eePosCellLogical | 3 | [`Selection.GetActivePointY`](../selection/selection_getactivepointy), [`Selection.GetAnchorPointY`](../selection/selection_getanchorpointy), [`Selection.GetBottomPointY`](../selection/selection_getbottompointy), [`Selection.GetTopPointY`](../selection/selection_gettoppointy), [`Selection.SetActivePoint`](../selection/selection_setactivepoint), [`Selection.SetAnchorPoint`](../selection/selection_setanchorpoint) |
| eePosCellView | 4 | [`Selection.GetActivePointY`](../selection/selection_getactivepointy), [`Selection.GetAnchorPointY`](../selection/selection_getanchorpointy), [`Selection.GetBottomPointY`](../selection/selection_getbottompointy), [`Selection.GetTopPointY`](../selection/selection_gettoppointy), [`Selection.SetActivePoint`](../selection/selection_setactivepoint), [`Selection.SetAnchorPoint`](../selection/selection_setanchorpoint) |
| eePosLogical | 2 | [`Selection.GetActivePointX`](../selection/selection_getactivepointx), [`Selection.GetActivePointY`](../selection/selection_getactivepointy), [`Selection.GetAnchorPointX`](../selection/selection_getanchorpointx), [`Selection.GetAnchorPointY`](../selection/selection_getanchorpointy), [`Selection.GetBottomPointX`](../selection/selection_getbottompointx), [`Selection.GetBottomPointY`](../selection/selection_getbottompointy), [`Selection.GetTopPointX`](../selection/selection_gettoppointx), [`Selection.GetTopPointY`](../selection/selection_gettoppointy), [`Selection.SetActivePoint`](../selection/selection_setactivepoint), [`Selection.SetAnchorPoint`](../selection/selection_setanchorpoint) |
| eePosLogicalA | 1 | [`Selection.GetActivePointX`](../selection/selection_getactivepointx), [`Selection.GetAnchorPointX`](../selection/selection_getanchorpointx), [`Selection.GetBottomPointX`](../selection/selection_getbottompointx), [`Selection.GetTopPointX`](../selection/selection_gettoppointx), [`Selection.SetActivePoint`](../selection/selection_setactivepoint), [`Selection.SetAnchorPoint`](../selection/selection_setanchorpoint) |
| eePosMouse | 1 | [`PopupMenu.Track`](../popupmenu/track) |
| eePosView | 0 | [`Selection.GetActivePointX`](../selection/selection_getactivepointx), [`Selection.GetActivePointY`](../selection/selection_getactivepointy), [`Selection.GetAnchorPointX`](../selection/selection_getanchorpointx), [`Selection.GetAnchorPointY`](../selection/selection_getanchorpointy), [`Selection.GetBottomPointX`](../selection/selection_getbottompointx), [`Selection.GetBottomPointY`](../selection/selection_getbottompointy), [`Selection.GetTopPointX`](../selection/selection_gettoppointx), [`Selection.GetTopPointY`](../selection/selection_gettoppointy), [`Selection.SetActivePoint`](../selection/selection_setactivepoint), [`Selection.SetAnchorPoint`](../selection/selection_setanchorpoint) |
| eePromptMultiline | 1 | [`Window.prompt`](../window/window_prompt) |
| eeQueryDefault | -2147483648 | [`Editor.GetProfileInt`](../editor/getprofileint) |
| eeRadioButtons | 4 | [`PopupMenu.MsgBox`](../popupmenu/msgbox) |
| eeRegCommon | 2147483392 | [`Editor.GetProfileInt`](../editor/getprofileint), [`Editor.GetProfileString`](../editor/getprofilestring), [`Editor.WriteProfileInt`](../editor/writeprofileint), [`Editor.WriteProfileString`](../editor/writeprofilestring) |
| eeRegConfig | 2147483424 | [`Editor.GetProfileInt`](../editor/getprofileint), [`Editor.GetProfileString`](../editor/getprofilestring), [`Editor.WriteProfileInt`](../editor/writeprofileint), [`Editor.WriteProfileString`](../editor/writeprofilestring) |
| eeRegEmEditorPlugins | 2147483440 | [`Editor.GetProfileInt`](../editor/getprofileint), [`Editor.GetProfileString`](../editor/getprofilestring), [`Editor.WriteProfileInt`](../editor/writeprofileint), [`Editor.WriteProfileString`](../editor/writeprofilestring) |
| eeRegEmEditorUsers | 2147483441 | [`Editor.GetProfileInt`](../editor/getprofileint), [`Editor.GetProfileString`](../editor/getprofilestring), [`Editor.WriteProfileInt`](../editor/writeprofileint), [`Editor.WriteProfileString`](../editor/writeprofilestring) |
| eeRegLMCommon | 2147483409 | [`Editor.GetProfileInt`](../editor/getprofileint), [`Editor.GetProfileString`](../editor/getprofilestring), [`Editor.WriteProfileInt`](../editor/writeprofileint), [`Editor.WriteProfileString`](../editor/writeprofilestring) |
| eeRegLMRegist | 2147483410 | [`Editor.GetProfileInt`](../editor/getprofileint), [`Editor.GetProfileString`](../editor/getprofilestring), [`Editor.WriteProfileInt`](../editor/writeprofileint), [`Editor.WriteProfileString`](../editor/writeprofilestring) |
| eeRegQWord | 11 | [`Editor.WriteProfileString`](../editor/writeprofilestring) |
| eeRegRegist | 2147483393 | [`Editor.GetProfileInt`](../editor/getprofileint), [`Editor.GetProfileString`](../editor/getprofilestring), [`Editor.WriteProfileInt`](../editor/writeprofileint), [`Editor.WriteProfileString`](../editor/writeprofilestring) |
| eeRemoveDuplicates | 134217728 | [`Document.CombineLines`](../document/combine_lines), [`Document.CombineColumns`](../document/combinecolumns), [`Document.Sort`](../document/sort), [`Document.SplitColumn`](../document/split_column), [`Selection.Sort`](../selection/sort) |
| eeReplaceAll | 16 | [`Selection.BatchReplace`](../selection/batch_replace), [`Selection.Replace`](../selection/selection_replace) |
| eeReplaceBackup | 8192 | [`Editor.BatchReplaceInFiles`](../editor/editor_batchreplaceinfiles), [`Editor.ReplaceInFiles`](../editor/editor_replaceinfiles) |
| eeReplaceKeepOpen | 4096 | [`Editor.BatchReplaceInFiles`](../editor/editor_batchreplaceinfiles), [`Editor.ReplaceInFiles`](../editor/editor_replaceinfiles) |
| eeReplaceSelOnly | 8 | [`Selection.Replace`](../selection/selection_replace) |
| eeRunFile | 0 | [`Editor.ExecuteMacro`](../editor/editor_executemacro) |
| eeRunText | 1 | [`Editor.ExecuteMacro`](../editor/editor_executemacro) |
| eeShift | 4 | [`KeyboardItem.Flags`](../keyboard_item/flags), [`KeyboardList.Add`](../keyboard_list/add) |
| eeShowTipActiveString | 1 | [`Window.ShowTip`](../window/show_tip) |
| eeShowTipCurrentCaret | 2 | [`Window.ShowTip`](../window/show_tip) |
| eeShowTipCurrentMouse | 3 | [`Window.ShowTip`](../window/show_tip) |
| eeShowTipHide | 0 | [`Window.ShowTip`](../window/show_tip) |
| eeSortBinaryComparison | 16777216 | [`Document.CombineLines`](../document/combine_lines), [`Document.CombineColumns`](../document/combinecolumns), [`Document.PivotTable`](../document/pivot_table), [`Document.Sort`](../document/sort), [`Document.SplitColumn`](../document/split_column), [`Selection.Sort`](../selection/sort) |
| eeSortColumns | 128 | [`Document.Sort`](../document/sort) |
| eeSortDigitGrouping | 64 | [`Document.Sort`](../document/sort) |
| eeSortDigitsAsNumbers | 8 | [`Document.CombineLines`](../document/combine_lines), [`Document.CombineColumns`](../document/combinecolumns), [`Document.PivotTable`](../document/pivot_table), [`Document.Sort`](../document/sort), [`Document.SplitColumn`](../document/split_column), [`Selection.Sort`](../selection/sort) |
| eeSortGroupIdentical | 1024 | [`Document.CombineLines`](../document/combine_lines), [`Document.CombineColumns`](../document/combinecolumns), [`Document.PivotTable`](../document/pivot_table), [`Document.Sort`](../document/sort), [`Document.SplitColumn`](../document/split_column), [`Selection.Sort`](../selection/sort) |
| eeSortIgnoreCase | 1 | [`Document.CombineLines`](../document/combine_lines), [`Document.CombineColumns`](../document/combinecolumns), [`Document.DeleteDuplicates`](../document/delete_duplicates), [`Document.PivotTable`](../document/pivot_table), [`Document.Sort`](../document/sort), [`Document.SplitColumn`](../document/split_column), [`Selection.Sort`](../selection/sort) |
| eeSortIgnoreKanaType | 65536 | [`Document.CombineLines`](../document/combine_lines), [`Document.CombineColumns`](../document/combinecolumns), [`Document.PivotTable`](../document/pivot_table), [`Document.Sort`](../document/sort), [`Document.SplitColumn`](../document/split_column), [`Selection.Sort`](../selection/sort) |
| eeSortIgnoreNonSpace | 2 | [`Document.CombineLines`](../document/combine_lines), [`Document.CombineColumns`](../document/combinecolumns), [`Document.PivotTable`](../document/pivot_table), [`Document.Sort`](../document/sort), [`Document.SplitColumn`](../document/split_column), [`Selection.Sort`](../selection/sort) |
| eeSortIgnorePrefix | 536870912 | [`Document.CombineLines`](../document/combine_lines), [`Document.CombineColumns`](../document/combinecolumns), [`Document.PivotTable`](../document/pivot_table), [`Document.Sort`](../document/sort), [`Document.SplitColumn`](../document/split_column), [`Selection.Sort`](../selection/sort) |
| eeSortIgnoreSymbols | 4 | [`Document.CombineLines`](../document/combine_lines), [`Document.CombineColumns`](../document/combinecolumns), [`Document.PivotTable`](../document/pivot_table), [`Document.Sort`](../document/sort), [`Document.SplitColumn`](../document/split_column), [`Selection.Sort`](../selection/sort) |
| eeSortIgnoreWidth | 131072 | [`Document.CombineLines`](../document/combine_lines), [`Document.CombineColumns`](../document/combinecolumns), [`Document.PivotTable`](../document/pivot_table), [`Document.Sort`](../document/sort), [`Document.SplitColumn`](../document/split_column), [`Selection.Sort`](../selection/sort) |
| eeSortInspectNotSelOnly | 512 | [`Document.Sort`](../document/sort) |
| eeSortInspectSelOnly | 256 | [`Document.DeleteDuplicates`](../document/delete_duplicates) |
| eeSortLengthView | 268435456 | [`Document.CombineLines`](../document/combine_lines), [`Document.CombineColumns`](../document/combinecolumns), [`Document.PivotTable`](../document/pivot_table), [`Document.Sort`](../document/sort), [`Document.SplitColumn`](../document/split_column), [`Selection.Sort`](../selection/sort) |
| eeSortMoveCursor | 2048 | [`Document.Sort`](../document/sort) |
| eeSortRemoveEmpty | 512 | [`Document.CombineLines`](../document/combine_lines), [`Document.CombineColumns`](../document/combinecolumns), [`Document.Sort`](../document/sort) |
| eeSortSelectionOnly | 262144 | [`Document.DeleteDuplicates`](../document/delete_duplicates), [`Document.Sort`](../document/sort) |
| eeSortStable | 33554432 | [`Document.CombineLines`](../document/combine_lines), [`Document.CombineColumns`](../document/combinecolumns), [`Document.PivotTable`](../document/pivot_table), [`Document.Sort`](../document/sort), [`Document.SplitColumn`](../document/split_column), [`Selection.Sort`](../selection/sort) |
| eeSortStringSort | 4096 | [`Document.CombineLines`](../document/combine_lines), [`Document.CombineColumns`](../document/combinecolumns), [`Document.PivotTable`](../document/pivot_table), [`Document.Sort`](../document/sort), [`Document.SplitColumn`](../document/split_column), [`Selection.Sort`](../selection/sort) |
| eeSortUnquoteCells | 8388608 | [`Document.Sort`](../document/sort) |
| eeSplitIntoColumns | 4 | [`Document.SplitColumn`](../document/split_column) |
| eeSplitIntoLines | 5 | [`Document.SplitColumn`](../document/split_column) |
| eeSplitIntoNone | 6 | [`Document.SplitColumn`](../document/split_column) |
| eeStatusEnabled | 2 | [`Editor.ExecutePlugin`](../editor/editor_executeplugin), [`Editor.QueryStatusByID`](../editor/editor_querystatusbyid) |
| eeStatusLatched | 4 | [`Editor.ExecutePlugin`](../editor/editor_executeplugin), [`Editor.QueryStatusByID`](../editor/editor_querystatusbyid) |
| eeTypeCpp | 4 | [`LanguageServerProp.Type`](../language_server_prop/type) |
| eeTypeCSS | 1 | [`LanguageServerProp.Type`](../language_server_prop/type) |
| eeTypeHTML | 0 | [`LanguageServerProp.Type`](../language_server_prop/type) |
| eeTypeJS | 2 | [`LanguageServerProp.Type`](../language_server_prop/type) |
| eeTypeJSON | 6 | [`LanguageServerProp.Type`](../language_server_prop/type) |
| eeTypePerl | 3 | [`LanguageServerProp.Type`](../language_server_prop/type) |
| eeTypePython | 5 | [`LanguageServerProp.Type`](../language_server_prop/type) |
| eeUseDiskMode | 4 | [`Editor.OpenFile`](../editor/editor_openfile) |
| eeValidateAdjustColumns | 1 | [`Document.ValidateCsv`](../document/validatecsv) |
| eeValidateAdjustEnlargeOnly | 64 | [`Document.ValidateCsv`](../document/validatecsv) |
| eeValidateAdjustVisibleOnly | 4 | [`Document.ValidateCsv`](../document/validatecsv) |
| eeValidateDetectNL | 8 | [`Document.ValidateCsv`](../document/validatecsv) |
| eeValidateDontClearOutput | 16 | [`Document.ValidateCsv`](../document/validatecsv) |
| eeValidateQuiet | 2 | [`Document.ValidateCsv`](../document/validatecsv) |
| eeValidateQuietIfNoError | 32 | [`Document.ValidateCsv`](../document/validatecsv) |
| eeVirtualKey | 1 | [`KeyboardItem.Flags`](../keyboard_item/flags), [`KeyboardList.Add`](../keyboard_list/add) |
| eeWidthAllTypes | 32256 | [`Selection.ChangeWidth`](../selection/selection_changewidth) |
| eeWidthAlphanumeric | 2048 | [`Selection.ChangeWidth`](../selection/selection_changewidth) |
| eeWidthCustom | 32768 | [`Selection.ChangeWidth`](../selection/selection_changewidth) |
| eeWidthFullWidth | 2 | [`Selection.ChangeWidth`](../selection/selection_changewidth) |
| eeWidthHalfWidth | 3 | [`Selection.ChangeWidth`](../selection/selection_changewidth) |
| eeWidthJapaneseYen | 16 | [`Selection.ChangeWidth`](../selection/selection_changewidth) |
| eeWidthKanaMarks | 16384 | [`Selection.ChangeWidth`](../selection/selection_changewidth) |
| eeWidthKatakana | 1024 | [`Selection.ChangeWidth`](../selection/selection_changewidth) |
| eeWidthKoreanWon | 32 | [`Selection.ChangeWidth`](../selection/selection_changewidth) |
| eeWidthMarks | 4096 | [`Selection.ChangeWidth`](../selection/selection_changewidth) |
| eeWidthRightDoubleQuotation | 128 | [`Selection.ChangeWidth`](../selection/selection_changewidth) |
| eeWidthRightSingleQuotation | 64 | [`Selection.ChangeWidth`](../selection/selection_changewidth) |
| eeWidthSpaces | 8192 | [`Selection.ChangeWidth`](../selection/selection_changewidth) |
| eeWrapByChar | 1 | [`GeneralProp.WrapMode`](../general_prop/wrap_mode) |
| eeWrapByPage | 3 | [`GeneralProp.WrapMode`](../general_prop/wrap_mode) |
| eeWrapByWindow | 2 | [`GeneralProp.WrapMode`](../general_prop/wrap_mode) |
| eeWrapNone | 0 | [`GeneralProp.WrapMode`](../general_prop/wrap_mode) |

## Version

Supported on EmEditor Professional Version 4.00 or later. Each constant can be used in the version that supports its property or method, or later.
