# キー操作を処理する (チュートリアル)

このページでは、プラグインが EmEditor より先にキー操作を受け取る方法を説明します。 {{win}}

## プラグインのショートカット キー

キーでプラグインを実行するだけなら、コードは必要ありません。ユーザーが、構成のプロパティの [\[キーボード\] ページ](../../dlg/properties/keyboard/index)でキーを割り当てます。プラグインは、\[プラグイン\] 分類にあります。

## キーの動作を変更する

EmEditor は、ショートカット キーを処理する前に、メッセージごとに `PreTranslateMessage` を呼び出します。この関数が TRUE を返すと、EmEditor はそのメッセージを処理しません。

次の例では、TAB キーを押すと、カーソルの前にある略語が元の語句に置き換わります。略語がない場合は、通常どおりタブが挿入されます。

```cpp
BOOL CMyFrame::PreTranslateMessage( HWND hwndView, MSG* pMsg )
{
	if( pMsg->message != WM_KEYDOWN || pMsg->wParam != VK_TAB || pMsg->hwnd != hwndView )  return FALSE;
	if( GetKeyState( VK_CONTROL ) < 0 || GetKeyState( VK_SHIFT ) < 0 )  return FALSE;
	if( Editor_GetSelTypeEx( hwndView, FALSE ) != SEL_TYPE_NONE )  return FALSE;   // 文字列が選択されている: TAB キーは選択した文字列を置き換えるか、インデントする

	struct { LPCWSTR pszShort; LPCWSTR pszLong; } const list[] = {
		{ L"btw", L"by the way" },
		{ L"brgds", L"Best regards," },
	};
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	const std::wstring str = GetLine( hwndView, pt.y ).substr( 0, pt.x );
	for( const auto& i : list ){
		const size_t cch = wcslen( i.pszShort );
		if( str.length() < cch || str.compare( str.length() - cch, cch, i.pszShort ) != 0 )  continue;
		if( str.length() > cch && iswalnum( str[str.length() - cch - 1] ) )  continue;   // 別の単語の末尾

		POINT_PTR ptStart = { pt.x - (LONG_PTR)cch, pt.y };
		Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &ptStart, FALSE );
		Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &pt, TRUE );
		Editor_InsertW( hwndView, i.pszLong );
		return TRUE;   // EmEditor はタブを挿入しない
	}
	return FALSE;
}
```

クラスにある、FALSE を返す `PreTranslateMessage` 関数を、次の行に置き換えます。

```cpp
BOOL PreTranslateMessage( HWND hwndView, MSG* pMsg );
```

`GetLine` 関数については、[各行を処理する (チュートリアル)](lines)を参照してください。

## 注意事項

- この関数は、マウスの移動も含めて、すべてのメッセージに対して呼び出されます。必要なメッセージでない場合は、すぐに関数を終了してください。
- `pMsg->hwnd` を `hwndView` と比較してください。比較しないと、ユーザーが検索ツール バーやほかのバーで押したキーまでプラグインが処理してしまいます。
- CTRL キーと SHIFT キーは `GetKeyState` で、ALT キーは `WM_SYSKEYDOWN` メッセージで調べます。
- 実際にキーを処理した場合だけ、TRUE を返してください。

プラグインのカスタム バーにコントロールのあるウィンドウを表示する場合、そのウィンドウのキーもこの関数で処理します。例については、[カスタム バーを作成する (チュートリアル)](custom_bar)を参照してください。

## 関連項目

- [EP\_PRE\_TRANSLATE\_MSG](../plugin_message/ep_pre_translate_msg)
- [入力された文字に応答する (チュートリアル)](typing)
- [Editor\_KeyboardProp](../macro/editor_keyboardprop)
- [1 つのプラグインに複数のコマンドを用意する (チュートリアル)](several_commands)
- [カーソルの位置に一覧を表示する (チュートリアル)](word_list)
