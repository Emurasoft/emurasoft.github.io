# 入力された文字に応答する (チュートリアル)

プラグインは、単語を修正したり補完したりするなど、ユーザーの文字入力に応答できます。 {{win}}

## 入力された文字列を置き換える

`EVENT_CHAR` は、文字が挿入された後に発生します。`lParam` の下位ワードが、その文字です。

次の例では、`(c)` を `©` に置き換えます。

```cpp
void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( !( nEvent & EVENT_CHAR ) || LOWORD( lParam ) != L')' )  return;

	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );   // カーソルは新しい文字の後にある
	const std::wstring str = GetLine( hwndView, pt.y );
	if( pt.x < 3 || str.compare( pt.x - 3, 3, L"(c)" ) != 0 )  return;

	POINT_PTR ptStart = { pt.x - 3, pt.y };
	Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &ptStart, FALSE );
	Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &pt, TRUE );   // TRUE を指定すると文字列を選択する
	Editor_InsertW( hwndView, L"\u00a9" );
}
```

`GetLine` 関数については、[各行を処理する (チュートリアル)](lines)を参照してください。最初に文字を調べ、目的の文字の場合だけ行の文字列を取得します。こうすると、文字の入力は遅くなりません。

## 変更された内容を調べる

`EVENT_CHANGE` でわかるのは、文書の内容が変更されたことだけです。`EVENT_HISTORY` では、何がどこで挿入または削除されたかもわかります。

次の例では、変更のたびに、その内容を \[アウトプット\] バーに書き込みます。

```cpp
void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( !( nEvent & EVENT_HISTORY ) )  return;

	const HISTORY_INFO* pInfo = (const HISTORY_INFO*)lParam;
	std::wstring str;
	switch( pInfo->nFlags & HISTORY_TYPE_MASK ){
	case HISTORY_INSERT_CHAR:
		str = L"typed a character";
		break;
	case HISTORY_INSERT_STRING:
		str = L"inserted a text";
		break;
	case HISTORY_BACK_SPACE:
	case HISTORY_DELETE_CHAR:
		str = L"deleted a character: ";
		str += (WCHAR)pInfo->nChar;
		break;
	case HISTORY_DELETE_STRING:
		str = L"deleted a text: ";
		if( pInfo->pszString != NULL )  str += pInfo->pszString;
		break;
	default:
		return;
	}
	if( pInfo->nFlags & HISTORY_INSIDE_UNDO )  str += L" (Undo)";
	str += L"\r\n";
	Editor_OutputString( hwndView, str.c_str(), FLAG_OPEN_OUTPUT );
}
```

すべてのメンバーについては、[HISTORY\_INFO](../structure/history_info) を参照してください。すべて置換では、このイベントは発生しません。ほかのコマンドでは非常に多く発生することがあるため、短い処理だけを行ってください。

## 括弧の自動補完を無効にする

EmEditor は、ユーザーが開き括弧を入力した時に、閉じ括弧を挿入できます。プラグインで同じ処理を行う場合は、`DisableAutoComplete` で TRUE を返してください。例については、[EP\_DISABLE\_AUTO\_COMPLETE](../plugin_message/ep_disable_auto_complete) を参照してください。

## 関連項目

- [キー操作を処理する (チュートリアル)](keys)
- [イベントに応答する (チュートリアル)](events)
- [イベント](../event/index)
- [イベントの順序を確認する (チュートリアル)](event_order)
- [カーソルの位置に一覧を表示する (チュートリアル)](word_list)
