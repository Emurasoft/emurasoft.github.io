# From a Macro to a Plug-in (Tutorial)

If you know the macros of EmEditor, you already know most of what a plug-in can do. This page shows the same task as a macro and as a plug-in, and lists the functions that correspond to the members of the macro objects. {{win}}

## The Same Task Twice

This macro numbers the lines of the document, and writes them to a new document.

```js
#language = "V8"
const nLines = document.GetLines();
let str = "";
for (let y = 1; y <= nLines; y++) {
  str += `${y}: ${document.GetLine(y)}\r\n`;
}
editor.NewFile();
document.write(str);
```

This plug-in does the same. The function `GetLine` is on the page [Useful Helper Functions (Tutorial)](helpers).

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str;
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	for( UINT_PTR y = 0; y < nLines; y++ ){
		str += std::to_wstring( y + 1 ) + L": " + GetLine( hwndView, y ) + L"\r\n";
	}
	Editor_ExecCommand( hwndView, EEID_FILE_NEW );
	Editor_InsertStringW( m_hWnd, str.c_str(), true );   // m_hWnd is the frame: the new document is active now
}
```

## What Is Different

| Macro | Plug-in |
| --- | --- |
| Lines and columns begin with 1. | Lines and columns begin with 0. |
| `document` is the active document. | The first parameter of each function is a window: the view `hwndView`, or the frame `m_hWnd`. If you change to another document, use `m_hWnd`, because it always means the active document. |
| Strings have any length. | First ask for the size, and then give the function a buffer that is large enough. |
| `document.write` inserts text as if the user typed it. | `Editor_InsertStringW` with `true` changes the newlines of the text to the newlines of the document. |
| An error stops the macro, and shows a message. | A function returns FALSE, 0, or -1. A mistake in the code can close EmEditor. See [Reliable Plug-ins (Tutorial)](reliable). |
| It ends after the last line. | It stays loaded, and also gets [events](events). |

## Members and Functions

| Macro | Plug-in |
| --- | --- |
| [`document.write`](../../macro/document/document_write) | [`Editor_InsertStringW`](../macro/editor_insertstringw) |
| [`document.Text`](../../macro/document/text) | [`Editor_GetTextW`](../macro/editor_gettextw) |
| [`document.GetLine`](../../macro/document/getline) | [`Editor_GetLineW`](../macro/editor_getlinew) |
| [`document.GetLines`](../../macro/document/getlines) | [`Editor_GetLines`](../macro/editor_getlines) |
| [`document.selection.Text`](../../macro/selection/selection_text) | [`Editor_GetSelTextW`](../macro/editor_getseltextw), [`Editor_InsertW`](../macro/editor_insertw) |
| [`document.selection.SetActivePoint`](../../macro/selection/selection_setactivepoint) | [`Editor_SetCaretPosEx`](../macro/editor_setcaretposex) |
| [`document.selection.GetActivePointX`](../../macro/selection/selection_getactivepointx) | [`Editor_GetCaretPos`](../macro/editor_getcaretpos) |
| [`document.selection.GetTopPointX`](../../macro/selection/selection_gettoppointx) | [`Editor_GetSelStart`](../macro/editor_getselstart) |
| [`document.selection.Find`](../../macro/selection/selection_find) | [`Editor_FindW`](../macro/editor_findw) |
| [`document.selection.Replace`](../../macro/selection/selection_replace) | [`Editor_FindReplace`](../macro/editor_findreplace) |
| [`document.FullName`](../../macro/document/document_fullname) | [`Editor_Info`](../macro/editor_info) with `EI_GET_FILE_NAME_EX` |
| [`document.Saved`](../../macro/document/document_saved) | [`Editor_GetModified`](../macro/editor_getmodified), [`Editor_SetModified`](../macro/editor_setmodified) (with the opposite meaning) |
| [`document.Save`](../../macro/document/document_save) | [`Editor_SaveFileW`](../macro/editor_savefilew) |
| [`document.ConfigName`](../../macro/document/document_configname) | [`Editor_GetConfigW`](../macro/editor_getconfigw), [`Editor_SetConfigW`](../macro/editor_setconfigw) |
| [`document.Config`](../../macro/document/config) | [`CCustomizeInfo`](../structure/customize_info). See [Settings of EmEditor (Tutorial)](editor_settings). |
| [`document.GetCell`](../../macro/document/getcell), [`document.SetCell`](../../macro/document/setcell) | [`Editor_GetCell`](../macro/editor_getcell), [`Editor_SetCell`](../macro/editor_setcell) |
| [`editor.NewFile`](../../macro/editor/editor_newfile) | [`Editor_ExecCommand`](../macro/editor_execcommand) with `EEID_FILE_NEW` |
| [`editor.OpenFile`](../../macro/editor/editor_openfile) | [`Editor_LoadFileW`](../macro/editor_loadfilew) |
| [`editor.ExecuteCommandByID`](../../macro/editor/editor_executecommandbyid) | [`Editor_ExecCommand`](../macro/editor_execcommand) with the same [ID](../cmdid/index) |
| [`editor.ExecutePlugin`](../../macro/editor/editor_executeplugin) | [`Editor_ExecPlugin`](../macro/editor_execplugin) |
| [`status`](../../macro/window/window_status) | [`Editor_SetStatusW`](../macro/editor_setstatusw) |
| [`OutputBar.writeln`](../../macro/output_bar/writeln) | [`Editor_OutputString`](../macro/editor_outputstring) |
| [`Redraw`](../../macro/window/window_redraw) | [`Editor_Redraw`](../macro/editor_redraw) |
| [`CombineHistory`](../../macro/window/combine_history) | [`Editor_Info`](../macro/editor_info) with `EI_COMBINE_HISTORY` |
| [`alert`](../../macro/window/window_alert), [`confirm`](../../macro/window/window_confirm) | `MessageBoxW` of Windows |
| [`prompt`](../../macro/window/window_prompt) | A dialog box. See [Dialog Box for the Properties (Tutorial)](dialog). |
| [`CreatePopupMenu`](../../macro/window/createpopupmenu) | `CreatePopupMenu` and `TrackPopupMenu` of Windows. See [Asking the User (Tutorial)](ask_user). |
| `setTimeout` | `SetTimer` of Windows, or the event `EVENT_IDLE` |

[Find the Right Function](find_function) lists more functions by task.

## Keep a Part as a Macro

You do not have to rewrite everything. [`Editor_RunMacro`](../macro/editor_runmacro) runs a macro from the plug-in, and [`Editor_ExecCommand`](../macro/editor_execcommand) runs any command of EmEditor.

## See Also

- [Plug-in or Macro?](../plugin_or_macro)
- [Your First Plug-in (Tutorial)](first_plugin)
- [Find the Right Function](find_function)
