# イベントの順序を確認する (チュートリアル)

ユーザーが 1 つの操作を行うと、多くの場合、EmEditor は複数のイベントを送ります。このページでは、どのイベントがどの順序で発生するかを示します。 {{win}}

## 操作ごとのイベント

次の表は、EmEditor 26.5 が送るイベントを示します。プラス記号は、複数のイベントが 1 回の呼び出しでまとめて通知されることを表します。矢印は、別々の呼び出しで通知されることを表します。

| ユーザーの操作 | イベント |
| --- | --- |
| ファイルを指定して EmEditor を起動する | EVENT\_CREATE\_FRAME → EVENT\_SET\_FOCUS → EVENT\_FILE\_OPENED → EVENT\_DOC\_SEL\_CHANGED |
| 文字を入力する、または Enter キーを押す | EVENT\_HISTORY → EVENT\_CARET\_MOVED + EVENT\_CHANGE → EVENT\_CHAR |
| Backspace キーを押す、または元に戻す、やり直しを実行する | EVENT\_HISTORY → EVENT\_CARET\_MOVED + EVENT\_CHANGE |
| 文書の内容を初めて変更する | 上と同じイベント。ただし、EVENT\_CHANGE の呼び出しに EVENT\_MODIFIED も含まれる |
| カーソルを移動する | EVENT\_CARET\_MOVED。画面がスクロールする場合は EVENT\_SCROLL も発生する |
| 文字列を選択する | EVENT\_CARET\_MOVED → EVENT\_SEL\_CHANGED |
| 行を並べ替える、または重複行を削除する | EVENT\_CHANGE |
| ファイルを保存する | EVENT\_SAVING → EVENT\_MODIFIED + EVENT\_CHANGE |
| ファイルを読み直す | EVENT\_FILE\_OPENED → EVENT\_CHANGE |
| 新しい文書を作成する | EVENT\_DOC\_SEL\_CHANGED → EVENT\_CONFIG\_CHANGED |
| 別のタブを選択する | EVENT\_DOC\_SEL\_CHANGED。切り替え先の文書の構成が異なる場合は、続けて EVENT\_CONFIG\_CHANGED が発生する |
| タブを閉じる | EVENT\_DOC\_CLOSE → EVENT\_DOC\_SEL\_CHANGED |
| EmEditor を終了する | EVENT\_DOC\_CLOSE → EVENT\_CLOSE\_FRAME |

細かい点まで、この表のとおりになることを前提にしないでください。別のバージョンでは、イベントの組み合わせが異なる場合があります。また、コマンドによっては、EVENT\_SEL\_CHANGED や EVENT\_CARET\_MOVED が 2 回以上発生します。

## プラグインを作成する時の注意

- EVENT\_CHANGE または EVENT\_CHAR が発生した時には、文書の内容は既に変更されています。
- EVENT\_CHANGE は、ファイルを保存した時にも発生します。文書の内容は変わっていないことがあります。
- EVENT\_SEL\_CHANGED は、何も選択されていない時にも発生することがあります。選択範囲を使用する前に、必ず取得し直してください。
- EVENT\_CHAR は、Backspace キー、Delete キー、文字列の貼り付けでは発生しません。すべての変更を検出するには、EVENT\_CHANGE を使用してください。
- EVENT\_HISTORY は、すべて置換、並べ替えなど、多数の行を一度に変更するコマンドでは発生しません。
- EVENT\_CLOSE は、EmEditor を終了する時には発生しません。また、フレームワークは、このイベントをプラグインのクラスに渡しません。データは、EVENT\_CLOSE\_FRAME が発生した時に保存してください。

## 実際のイベントを確認する

次のプラグインは、一時ファイルのフォルダーにある `events.txt` ファイルにイベントを書き込みます。何か操作を行ってから、このファイルを開いてください。

```cpp
static void WriteLog( LPCWSTR pszText )
{
	WCHAR szPath[MAX_PATH];
	if( ExpandEnvironmentStringsW( L"%TEMP%\\events.txt", szPath, _countof( szPath ) ) == 0 )  return;
	FILE* fp = NULL;
	if( _wfopen_s( &fp, szPath, L"a, ccs=UTF-8" ) != 0 || fp == NULL )  return;
	fputws( pszText, fp );
	fclose( fp );
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	static const struct { UINT nEvent; LPCWSTR pszName; } aEvents[] = {
		{ EVENT_CREATE_FRAME, L"CREATE_FRAME" }, { EVENT_CLOSE_FRAME, L"CLOSE_FRAME" },
		{ EVENT_FILE_OPENED, L"FILE_OPENED" }, { EVENT_DOC_SEL_CHANGED, L"DOC_SEL_CHANGED" },
		{ EVENT_DOC_CLOSE, L"DOC_CLOSE" }, { EVENT_CONFIG_CHANGED, L"CONFIG_CHANGED" },
		{ EVENT_SAVING, L"SAVING" }, { EVENT_MODIFIED, L"MODIFIED" },
		{ EVENT_CHANGE, L"CHANGE" }, { EVENT_CHAR, L"CHAR" }, { EVENT_HISTORY, L"HISTORY" },
		{ EVENT_SEL_CHANGED, L"SEL_CHANGED" }, { EVENT_CARET_MOVED, L"CARET_MOVED" },
		{ EVENT_SCROLL, L"SCROLL" }, { EVENT_SET_FOCUS, L"SET_FOCUS" }, { EVENT_KILL_FOCUS, L"KILL_FOCUS" },
	};
	std::wstring str;
	for( const auto& e : aEvents ){
		if( nEvent & e.nEvent )  str += std::wstring( e.pszName ) + L" ";
	}
	if( str.empty() )  return;   // EVENT_IDLE など
	WCHAR sz[40];
	swprintf_s( sz, L"lParam=%IX\n", (UINT_PTR)lParam );
	WriteLog( ( str + sz ).c_str() );
}
```

## 関連項目

- [イベントに応答する (チュートリアル)](events)
- [イベント](../event/index)
- [安定したプラグインを作成する (チュートリアル)](reliable)
