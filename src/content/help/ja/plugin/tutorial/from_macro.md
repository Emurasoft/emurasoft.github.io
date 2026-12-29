# マクロをプラグインに書き換える (チュートリアル)

EmEditor のマクロを知っていれば、プラグインでできることの大部分は既に知っていることになります。このページでは、同じ処理をマクロとプラグインの両方で示し、マクロのオブジェクトのメンバーに対応する関数の一覧を掲載します。 {{win}}

## 同じ処理を両方で書く

次のマクロは、文書の各行に番号を付けて、新しい文書に書き込みます。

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

次のプラグインは、同じ処理を行います。`GetLine` 関数は、[便利な補助関数を使用する (チュートリアル)](helpers)のページにあります。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str;
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	for( UINT_PTR y = 0; y < nLines; y++ ){
		str += std::to_wstring( y + 1 ) + L": " + GetLine( hwndView, y ) + L"\r\n";
	}
	Editor_ExecCommand( hwndView, EEID_FILE_NEW );
	Editor_InsertStringW( m_hWnd, str.c_str(), true );   // m_hWnd はフレームなので、この時点では新しい文書がアクティブになっている
}
```

## 異なる点

| マクロ | プラグイン |
| --- | --- |
| 行と桁は 1 から始まります。 | 行と桁は 0 から始まります。 |
| `document` は、アクティブな文書です。 | 各関数の最初のパラメーターは、ウィンドウです。ビュー `hwndView` またはフレーム `m_hWnd` を指定します。別の文書に切り替える場合は、常にアクティブな文書を表す `m_hWnd` を使用してください。 |
| 文字列の長さに制限はありません。 | 最初にサイズを取得し、次に十分な大きさのバッファーを関数に渡します。 |
| `document.write` は、ユーザーが入力した場合と同じように文字列を挿入します。 | `Editor_InsertStringW` に `true` を指定すると、文字列の改行コードが文書の改行コードに変更されます。 |
| エラーが発生すると、マクロは停止し、メッセージが表示されます。 | 関数は、FALSE、0、または -1 を返します。コードに誤りがあると、EmEditor が終了することがあります。[安定したプラグインを作成する (チュートリアル)](reliable)を参照してください。 |
| 最後の行を実行すると終了します。 | 読み込まれたままになり、[イベント](events)も受け取ります。 |

## メンバーと関数の対応

| マクロ | プラグイン |
| --- | --- |
| [`document.write`](../../macro/document/document_write) | [`Editor_InsertStringW`](../macro/editor_insertstringw) |
| [`document.Text`](../../macro/document/text) | [`Editor_GetTextW`](../macro/editor_gettextw) |
| [`document.GetLine`](../../macro/document/getline) | [`Editor_GetLineW`](../macro/editor_getlinew) |
| [`document.GetLines`](../../macro/document/getlines) | [`Editor_GetLines`](../macro/editor_getlines) |
| [`document.selection.Text`](../../macro/selection/selection_text) | [`Editor_GetSelTextW`](../macro/editor_getseltextw)、[`Editor_InsertW`](../macro/editor_insertw) |
| [`document.selection.SetActivePoint`](../../macro/selection/selection_setactivepoint) | [`Editor_SetCaretPosEx`](../macro/editor_setcaretposex) |
| [`document.selection.GetActivePointX`](../../macro/selection/selection_getactivepointx) | [`Editor_GetCaretPos`](../macro/editor_getcaretpos) |
| [`document.selection.GetTopPointX`](../../macro/selection/selection_gettoppointx) | [`Editor_GetSelStart`](../macro/editor_getselstart) |
| [`document.selection.Find`](../../macro/selection/selection_find) | [`Editor_FindW`](../macro/editor_findw) |
| [`document.selection.Replace`](../../macro/selection/selection_replace) | [`Editor_FindReplace`](../macro/editor_findreplace) |
| [`document.FullName`](../../macro/document/document_fullname) | [`Editor_Info`](../macro/editor_info) と `EI_GET_FILE_NAME_EX` |
| [`document.Saved`](../../macro/document/document_saved) | [`Editor_GetModified`](../macro/editor_getmodified)、[`Editor_SetModified`](../macro/editor_setmodified) (値の意味は逆) |
| [`document.Save`](../../macro/document/document_save) | [`Editor_SaveFileW`](../macro/editor_savefilew) |
| [`document.ConfigName`](../../macro/document/document_configname) | [`Editor_GetConfigW`](../macro/editor_getconfigw)、[`Editor_SetConfigW`](../macro/editor_setconfigw) |
| [`document.Config`](../../macro/document/config) | [`CCustomizeInfo`](../structure/customize_info)。[EmEditor の設定を取得、変更する (チュートリアル)](editor_settings)を参照してください。 |
| [`document.GetCell`](../../macro/document/getcell)、[`document.SetCell`](../../macro/document/setcell) | [`Editor_GetCell`](../macro/editor_getcell)、[`Editor_SetCell`](../macro/editor_setcell) |
| [`editor.NewFile`](../../macro/editor/editor_newfile) | [`Editor_ExecCommand`](../macro/editor_execcommand) と `EEID_FILE_NEW` |
| [`editor.OpenFile`](../../macro/editor/editor_openfile) | [`Editor_LoadFileW`](../macro/editor_loadfilew) |
| [`editor.ExecuteCommandByID`](../../macro/editor/editor_executecommandbyid) | [`Editor_ExecCommand`](../macro/editor_execcommand) ([ID](../cmdid/index) は同じ) |
| [`editor.ExecutePlugin`](../../macro/editor/editor_executeplugin) | [`Editor_ExecPlugin`](../macro/editor_execplugin) |
| [`status`](../../macro/window/window_status) | [`Editor_SetStatusW`](../macro/editor_setstatusw) |
| [`OutputBar.writeln`](../../macro/output_bar/writeln) | [`Editor_OutputString`](../macro/editor_outputstring) |
| [`Redraw`](../../macro/window/window_redraw) | [`Editor_Redraw`](../macro/editor_redraw) |
| [`CombineHistory`](../../macro/window/combine_history) | [`Editor_Info`](../macro/editor_info) と `EI_COMBINE_HISTORY` |
| [`alert`](../../macro/window/window_alert)、[`confirm`](../../macro/window/window_confirm) | Windows の `MessageBoxW` |
| [`prompt`](../../macro/window/window_prompt) | ダイアログ ボックス。[プロパティのダイアログ ボックスを作成する (チュートリアル)](dialog)を参照してください。 |
| [`CreatePopupMenu`](../../macro/window/createpopupmenu) | Windows の `CreatePopupMenu` と `TrackPopupMenu`。[ユーザーに確認や選択を求める (チュートリアル)](ask_user)を参照してください。 |
| `setTimeout` | Windows の `SetTimer`、または `EVENT_IDLE` イベント |

ほかの関数については、[使用する関数を探す](find_function)の目的別の一覧を参照してください。

## 一部をマクロのまま使用する

すべてを書き換える必要はありません。[`Editor_RunMacro`](../macro/editor_runmacro) を使用すると、プラグインからマクロを実行できます。また、[`Editor_ExecCommand`](../macro/editor_execcommand) を使用すると、EmEditor のすべてのコマンドを実行できます。

## 関連項目

- [プラグインとマクロの使い分け](../plugin_or_macro)
- [最初のプラグインを作成する (チュートリアル)](first_plugin)
- [使用する関数を探す](find_function)
