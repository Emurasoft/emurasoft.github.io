# プラグインを高速化する (チュートリアル)

小さなファイルでは問題なく動作するプラグインでも、10 万行のファイルでは遅くなることがあります。ほとんどの場合、原因はわずか数行のコードです。このページでは、どの方法が速いかを説明します。例では、[便利な補助関数を使用する (チュートリアル)](helpers)の `EditorHelpers.h` ファイルを使用します。 {{win}}

## 1 回で変更する

次の例では、各行の先頭に `> ` を挿入します。コードはわかりやすいのですが、低速です。EmEditor が、カーソルの移動、画面の描画、「元に戻す」のための記録を 1 行ごとに行うからです。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	for( UINT_PTR y = 0; y < nLines; y++ ){
		MoveCursor( hwndView, 0, y );
		InsertText( hwndView, L"> " );
	}
}
```

次の例でも、結果は同じです。文書全体を読み取り、新しい文字列をメモリ上で作成して、1 回で挿入します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const std::wstring str = GetText( hwndView );
	std::wstring strNew;
	strNew.reserve( str.length() + str.length() / 4 );
	size_t nStart = 0;
	for( ;; ){
		const size_t nEnd = str.find( L'\n', nStart );
		strNew += L"> ";
		strNew.append( str, nStart, nEnd == std::wstring::npos ? nEnd : nEnd + 1 - nStart );
		if( nEnd == std::wstring::npos )  break;
		nStart = nEnd + 1;
	}
	Editor_ExecCommand( hwndView, EEID_EDIT_SELECT_ALL );
	InsertText( hwndView, strNew );   // 変更は 1 回なので、元に戻す操作も 1 回で済む
}
```

EmEditor の機能だけで変更できる場合は、関数を 1 回呼び出すだけで済みます。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_FindReplace( hwndView, FLAG_REPLACE_ALL | FLAG_FIND_REG_EXP | FLAG_FIND_NO_PROMPT, L"^", L"> ", NULL, NULL );
}
```

次の表は、高速なコンピューターで測定した時間です。ほかのコンピューターでは数値は異なりますが、同じような傾向になります。

| 方法 | 1 万行 | 10 万行 |
| --- | --- | --- |
| 1 行ごとに変更する | 8.5 秒 | 測定していません |
| 1 行ごとに変更する (`Editor_Redraw` を使用) | 1.2 秒 | 9.5 秒 |
| 文書全体を読み取り、1 回で挿入する | 0.005 秒 | 0.03 秒 |
| `Editor_FindReplace` | 0.005 秒 | 0.03 秒 |

- 多数の場所を別々に変更する必要がある場合は、`EditorHelpers.h` の `CManyChanges` クラスを使用してください。このクラスは、[`Editor_Redraw`](../macro/editor_redraw) で描画を停止し、すべての変更を 1 回の「元に戻す」で元に戻せるようにします。
- 一部だけを変更する場合は、その部分だけを選択して置き換えてください。文書全体を置き換えると、ブックマークが失われることがあります。
- 検索に使用する関数については、[検索、置換する (チュートリアル)](search)を参照してください。

## 1 回で読み取る

数行だけが必要な場合は、[`Editor_GetLineW`](../macro/editor_getlinew) が適しています。すべての行が必要な場合は、[`Editor_GetTextW`](../macro/editor_gettextw) で文書全体を読み取り、メモリ上で処理してください。100 万行の文書では、1.2 秒かかっていた処理が 0.12 秒で終わりました。

次の例では、最も長い行を探します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const std::wstring str = GetText( hwndView );
	size_t nLine = 1, nLongest = 1, cchLongest = 0;
	for( LPCWSTR p = str.c_str(); ; nLine++ ){
		const size_t cch = wcscspn( p, L"\r\n" );   // 行の長さ
		if( cch > cchLongest ){
			cchLongest = cch;
			nLongest = nLine;
		}
		p += cch;
		if( *p == 0 )  break;
		p += ( p[0] == L'\r' && p[1] == L'\n' ) ? 2 : 1;   // CR+LF は 1 つの改行
	}
	SetStatus( hwndView, L"Line %Iu is the longest line (%Iu characters).", nLongest, cchLongest );
}
```

文書全体を読み取るには、1 文字につき 2 バイトのメモリが必要です。非常に大きなファイルでは、少しずつ読み取ってください。[大きなファイルを処理する (チュートリアル)](large_files)を参照してください。

## イベントのたびに処理しない

`OnEvents` は、キーを押すたび、カーソルが移動するたびに実行されます。この関数に時間がかかると、文字の入力が遅くなります。

- 最初に `nEvent` を確認し、必要なイベントでない場合は、すぐに関数から戻ってください。
- 文書の内容から何かを計算する場合、イベントでは内容が変更されたことだけを記録しておきます。計算は、`EVENT_IDLE` が発生した時か、最後の変更から少し時間がたった後に行ってください。[安定したプラグインを作成する (チュートリアル)](reliable)と[タイマーで処理を遅らせる、繰り返す (チュートリアル)](timer)を参照してください。
- `QueryStatus` も頻繁に実行されます。既にわかっている値を返すだけにし、この関数の中でファイルを読み取らないでください。

## 時間のかかる処理

それでも処理に 1 秒を超える時間がかかる場合は、計算をスレッドに移して、ユーザーが作業を続けられるようにしてください。スレッドでは、文書を操作しないでください。[時間のかかる処理をバックグラウンドで実行する (チュートリアル)](thread)を参照してください。

## 時間を測定する

コードを変更する前と後に、時間を測定してください。デバッグ版は非常に遅いため、プラグインのリリース版で測定します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LARGE_INTEGER nFrequency, nStart, nEnd;
	QueryPerformanceFrequency( &nFrequency );
	QueryPerformanceCounter( &nStart );

	const std::wstring str = GetText( hwndView );   // 測定するコード

	QueryPerformanceCounter( &nEnd );
	SetStatus( hwndView, L"%.1f ms", ( nEnd.QuadPart - nStart.QuadPart ) * 1000.0 / nFrequency.QuadPart );
}
```

Visual Studio のプロファイラーを使用すると、どの関数に時間がかかっているかがわかります。**デバッグ** メニューの **パフォーマンス プロファイラー** で起動します。

## 関連項目

- [大きなファイルを処理する (チュートリアル)](large_files)
- [時間のかかる処理をバックグラウンドで実行する (チュートリアル)](thread)
- [多数の変更をまとめる、元に戻す (チュートリアル)](undo)
- [安定したプラグインを作成する (チュートリアル)](reliable)
