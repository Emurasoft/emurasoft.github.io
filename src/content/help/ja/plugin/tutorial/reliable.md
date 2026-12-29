# 安定したプラグインを作成する (チュートリアル)

プラグインは、EmEditor の中で実行されます。プラグインのエラーが原因で EmEditor が終了し、ユーザーが編集中の内容を失うことがあります。このページでは、よくある誤りを防ぐ方法を説明します。エラーが発生した場所を調べる方法については、[プラグインでエラーが発生した場合は (チュートリアル)](crash)を参照してください。 {{win}}

## 例外をキャッチする

C++ ライブラリの関数は、メモリが足りない場合などに例外をスローします。クラスの関数の外に例外を出してはいけません。

次の例では、すべての行の数値を合計します。行が数値でない場合、`std::stoull` は例外をスローします。

```cpp
#include <stdexcept>

static UINT64 SumNumbers( HWND hwndView )
{
	UINT64 nSum = 0;
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	for( UINT_PTR y = 0; y < nLines; y++ ){
		const std::wstring str = GetLine( hwndView, y );
		if( !str.empty() )  nSum += std::stoull( str );   // 行が数値でない場合は例外をスローする
	}
	return nSum;
}

void CMyFrame::OnCommand( HWND hwndView )
{
	try {
		Editor_SetStatusW( hwndView, std::to_wstring( SumNumbers( hwndView ) ).c_str() );
	}
	catch( const std::bad_alloc& ){
		MessageBoxW( m_hWnd, L"There is not enough memory.", L"My Plug-in", MB_OK | MB_ICONSTOP );
	}
	catch( const std::exception& ){
		MessageBoxW( m_hWnd, L"A line is not a number.", L"My Plug-in", MB_OK | MB_ICONSTOP );
	}
}
```

`GetLine` 関数については、[各行を処理する (チュートリアル)](lines)を参照してください。

## イベントで内容を変更する

プラグインは、`EVENT_CHANGE` が発生した時に文書の内容を変更できます。プラグインがイベントを処理している間は、プラグイン自身の変更による新しいイベントは通常発生しないため、無限ループにはなりません。バーの一覧の更新など、自身の変更に合わせた処理が必要な場合は、同じ関数の中で行ってください。

次の例では、全角の空白をそれぞれ 2 つの半角の空白に置き換えます。

```cpp
void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( !( nEvent & EVENT_CHANGE ) )  return;

	Editor_FindReplace( hwndView, FLAG_REPLACE_ALL | FLAG_FIND_CASE | FLAG_FIND_NO_PROMPT, L"\u3000", L"  ", NULL, NULL );
}
```

ユーザーが \[元に戻す\] を選択すると、`EVENT_CHANGE` がもう一度発生し、この例は文字列をもう一度置き換えます。ユーザーは、このような変更を元に戻すことができません。元の文字が文書に決して含まれてはならない場合にだけ使用してください。

## EmEditor のアイドル時に処理する

一部のイベントは、キーを押すたびに発生します。変更されたことだけを記録しておき、`EVENT_IDLE` が発生した時に処理を行ってください。

```cpp
void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( nEvent & ( EVENT_CHANGE | EVENT_DOC_SEL_CHANGED ) ){
		m_bUpdate = true;    // 記録するだけ
	}
	if( ( nEvent & EVENT_IDLE ) && m_bUpdate ){
		m_bUpdate = false;
		WCHAR sz[80];
		swprintf_s( sz, L"%Iu lines", Editor_GetLines( hwndView, POS_LOGICAL_W ) );
		Editor_SetStatusW( hwndView, sz );
	}
}

void CMyFrame::OnCommand( HWND hwndView )
{
}
```

クラスに次の行を追加します。

```cpp
bool m_bUpdate = true;
```

## チェック リスト

- `Editor_GetLineW` や `Editor_GetTextW` など、バッファーを使用する関数では、最初にバッファーのサイズを取得し、戻り値を確認してください。
- パスは、`MAX_PATH` より長い場合があります。`EI_GET_FILE_NAME_EX` は、どのような長さのパスでも返します。[STRING\_BUF](../structure/string_buf) を参照してください。
- 構造体のすべてのメンバーを 0 で初期化し、`cbSize` を設定してください。`COMPARE_INFO ci = { 0 }; ci.cbSize = sizeof( ci );`
- 文書のインデックスは保存しないでください。ユーザーがタブを移動したり閉じたりすると変わります。ハンドル (`HEEDOC`) を保存してください。
- `hwndView` をグローバル変数に保存しないでください。複数のウィンドウが開いている場合があります。[複数のウィンドウに対応する (チュートリアル)](windows)を参照してください。
- `EVENT_CLOSE_FRAME` が発生したら、ウィンドウを破棄し、タイマーを停止し、スレッドが終了するまで待ってください。
- 空の文書、読み取り専用のファイル、複数の選択範囲、CSV モード、高速ビュー モードでプラグインをテストしてください。

## 関連項目

- [ビルドとデバッグ (チュートリアル)](build_debug)
- [プラグインが動作しない場合は (チュートリアル)](troubleshoot)
- [時間のかかる処理をバックグラウンドで実行する (チュートリアル)](thread)
- [大きなファイルを処理する (チュートリアル)](large_files)
- [プラグインでエラーが発生した場合は (チュートリアル)](crash)
- [プラグインを高速化する (チュートリアル)](speed)
