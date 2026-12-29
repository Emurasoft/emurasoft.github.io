# 매크로에서 플러그 인으로 (튜토리얼)

EmEditor의 매크로를 알고 있다면 플러그 인으로 할 수 있는 일도 대부분 이미 알고 있는 셈입니다. 이 페이지에서는 같은 작업을 매크로와 플러그 인으로 각각 보여 주고, 매크로 개체의 멤버에 해당하는 함수를 소개합니다. {{win}}

## 같은 작업을 두 가지 방법으로

다음 매크로는 문서의 줄에 번호를 붙여 새 문서에 씁니다.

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

다음 플러그 인은 같은 일을 합니다. `GetLine` 함수는 [유용한 도우미 함수 (튜토리얼)](helpers)에 있습니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str;
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	for( UINT_PTR y = 0; y < nLines; y++ ){
		str += std::to_wstring( y + 1 ) + L": " + GetLine( hwndView, y ) + L"\r\n";
	}
	Editor_ExecCommand( hwndView, EEID_FILE_NEW );
	Editor_InsertStringW( m_hWnd, str.c_str(), true );   // m_hWnd는 프레임이며, 이제 새 문서가 활성 문서임
}
```

## 다른 점

| 매크로 | 플러그 인 |
| --- | --- |
| 줄과 열은 1부터 시작합니다. | 줄과 열은 0부터 시작합니다. |
| `document`는 활성 문서입니다. | 각 함수의 첫 번째 매개 변수는 창, 즉 보기 `hwndView` 또는 프레임 `m_hWnd`입니다. 다른 문서로 전환하는 경우에는 항상 활성 문서를 뜻하는 `m_hWnd`를 사용하십시오. |
| 문자열의 길이에는 제한이 없습니다. | 먼저 크기를 가져온 다음, 충분히 큰 버퍼를 함수에 전달합니다. |
| `document.write`는 사용자가 입력한 것처럼 텍스트를 삽입합니다. | `Editor_InsertStringW`에 `true`를 지정하면 텍스트의 개행이 문서의 개행으로 변경됩니다. |
| 오류가 발생하면 매크로가 중지되고 메시지가 표시됩니다. | 함수가 FALSE, 0 또는 -1을 반환합니다. 코드에 실수가 있으면 EmEditor가 종료될 수 있습니다. [안정적인 플러그 인 만들기 (튜토리얼)](reliable)을 참조하십시오. |
| 마지막 줄을 실행하면 끝납니다. | 계속 로드되어 있으며 [이벤트](events)도 받습니다. |

## 멤버와 함수

| 매크로 | 플러그 인 |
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
| [`document.FullName`](../../macro/document/document_fullname) | [`Editor_Info`](../macro/editor_info)와 `EI_GET_FILE_NAME_EX` |
| [`document.Saved`](../../macro/document/document_saved) | [`Editor_GetModified`](../macro/editor_getmodified), [`Editor_SetModified`](../macro/editor_setmodified)(의미가 반대임) |
| [`document.Save`](../../macro/document/document_save) | [`Editor_SaveFileW`](../macro/editor_savefilew) |
| [`document.ConfigName`](../../macro/document/document_configname) | [`Editor_GetConfigW`](../macro/editor_getconfigw), [`Editor_SetConfigW`](../macro/editor_setconfigw) |
| [`document.Config`](../../macro/document/config) | [`CCustomizeInfo`](../structure/customize_info). [EmEditor의 설정 (튜토리얼)](editor_settings)을 참조하십시오. |
| [`document.GetCell`](../../macro/document/getcell), [`document.SetCell`](../../macro/document/setcell) | [`Editor_GetCell`](../macro/editor_getcell), [`Editor_SetCell`](../macro/editor_setcell) |
| [`editor.NewFile`](../../macro/editor/editor_newfile) | [`Editor_ExecCommand`](../macro/editor_execcommand)와 `EEID_FILE_NEW` |
| [`editor.OpenFile`](../../macro/editor/editor_openfile) | [`Editor_LoadFileW`](../macro/editor_loadfilew) |
| [`editor.ExecuteCommandByID`](../../macro/editor/editor_executecommandbyid) | [`Editor_ExecCommand`](../macro/editor_execcommand)(같은 [ID](../cmdid/index)를 사용) |
| [`editor.ExecutePlugin`](../../macro/editor/editor_executeplugin) | [`Editor_ExecPlugin`](../macro/editor_execplugin) |
| [`status`](../../macro/window/window_status) | [`Editor_SetStatusW`](../macro/editor_setstatusw) |
| [`OutputBar.writeln`](../../macro/output_bar/writeln) | [`Editor_OutputString`](../macro/editor_outputstring) |
| [`Redraw`](../../macro/window/window_redraw) | [`Editor_Redraw`](../macro/editor_redraw) |
| [`CombineHistory`](../../macro/window/combine_history) | [`Editor_Info`](../macro/editor_info)와 `EI_COMBINE_HISTORY` |
| [`alert`](../../macro/window/window_alert), [`confirm`](../../macro/window/window_confirm) | Windows의 `MessageBoxW` |
| [`prompt`](../../macro/window/window_prompt) | 대화 상자. [속성 대화 상자 (튜토리얼)](dialog)을 참조하십시오. |
| [`CreatePopupMenu`](../../macro/window/createpopupmenu) | Windows의 `CreatePopupMenu`와 `TrackPopupMenu`. [사용자에게 묻기 (튜토리얼)](ask_user)을 참조하십시오. |
| `setTimeout` | Windows의 `SetTimer` 또는 `EVENT_IDLE` 이벤트 |

더 많은 함수를 작업별로 보려면 [작업에 맞는 함수 찾기](find_function)를 참조하십시오.

## 일부를 매크로로 남겨 두려면

모든 것을 다시 작성할 필요는 없습니다. 플러그 인에서 [`Editor_RunMacro`](../macro/editor_runmacro)로 매크로를 실행하고, [`Editor_ExecCommand`](../macro/editor_execcommand)로 EmEditor의 모든 명령을 실행할 수 있습니다.

## 참조

- [플러그 인과 매크로 비교](../plugin_or_macro)
- [첫 번째 플러그 인 (튜토리얼)](first_plugin)
- [작업에 맞는 함수 찾기](find_function)
