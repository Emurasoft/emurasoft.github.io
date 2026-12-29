# タイマーで処理を遅らせる、繰り返す (チュートリアル)

処理によっては、キーが押されるたびに実行するのではなく、ユーザーが入力を止めてから実行するほうが適しています。また、1 分ごとなど、一定の間隔で繰り返す処理もあります。どちらの場合も、タイマーを使用します。 {{win}}

## ユーザーが入力を止めるまで待つ

次の例では、最後の変更から 1 秒後に、文書の単語を数えます。1 秒たつ前にユーザーが再び入力すると、待ち時間は最初からになります。

`MyPlugin.h` の先頭に、`#include <map>` を追加します。クラスに次の行を追加します。

```cpp
UINT_PTR m_nTimer = 0;
void StartTimer();
void StopTimer();
void CountWords();
```

```cpp
constexpr UINT WAIT_TIME = 1000;   // ミリ秒
static std::map<UINT_PTR, CMyFrame*> s_timers;   // 各タイマーに対応するウィンドウ

// Windows は、この関数を EmEditor のスレッドで呼び出す。
static void CALLBACK OnTimer( HWND, UINT, UINT_PTR nTimer, DWORD )
{
	const auto it = s_timers.find( nTimer );
	if( it == s_timers.end() )  return;
	CMyFrame* pFrame = it->second;
	pFrame->StopTimer();
	pFrame->CountWords();
}

void CMyFrame::StartTimer()
{
	StopTimer();   // 待ち時間を最初からやり直す
	m_nTimer = SetTimer( NULL, 0, WAIT_TIME, OnTimer );
	if( m_nTimer != 0 )  s_timers[m_nTimer] = this;
}

void CMyFrame::StopTimer()
{
	if( m_nTimer == 0 )  return;
	KillTimer( NULL, m_nTimer );
	s_timers.erase( m_nTimer );
	m_nTimer = 0;
}

void CMyFrame::CountWords()
{
	const UINT_PTR nLines = Editor_GetLines( m_hWnd, POS_LOGICAL_W );
	UINT64 nWords = 0;
	for( UINT_PTR y = 0; y < nLines; y++ ){
		bool bInWord = false;
		for( const WCHAR c : GetLine( m_hWnd, y ) ){
			const bool bLetter = iswalnum( c ) != 0;
			if( bLetter && !bInWord )  nWords++;
			bInWord = bLetter;
		}
	}
	WCHAR sz[80];
	swprintf_s( sz, L"%llu words", nWords );
	Editor_SetStatusW( m_hWnd, sz );
}

void CMyFrame::OnCommand( HWND hwndView )
{
	CountWords();
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( nEvent & EVENT_CLOSE_FRAME ){
		StopTimer();   // 停止しないと、既に存在しない関数を Windows が呼び出す
		return;
	}
	if( nEvent & ( EVENT_CHANGE | EVENT_DOC_SEL_CHANGED ) )  StartTimer();
}
```

`GetLine` 関数は、[各行を処理する (チュートリアル)](lines)にあります。

数ミリ秒で終わる処理では、`EVENT_IDLE` を使用するほうが簡単ですが、このイベントは、キー入力の合間にも発生することがあります。それより時間のかかる処理では、タイマーを使用してください。タイマーの関数の実行中、ユーザーは文字を入力できないため、処理に約 0.1 秒を超える時間がかかる場合は、[スレッド](thread)を使用してください。

## 処理を繰り返す

次の例では、10 秒ごとに文書を確認し、保存されていない状態が何分続いているかを表示します。別のタブを選択すると、時間は最初から数え直されます。

```cpp
UINT_PTR m_nTimer = 0;
ULONGLONG m_nChanged = 0;
void Remind();
```

```cpp
constexpr UINT INTERVAL = 10 * 1000;   // ミリ秒
static std::map<UINT_PTR, CMyFrame*> s_timers;   // 各タイマーに対応するウィンドウ

static void CALLBACK OnTimer( HWND, UINT, UINT_PTR nTimer, DWORD )
{
	const auto it = s_timers.find( nTimer );
	if( it != s_timers.end() )  it->second->Remind();
}

void CMyFrame::Remind()
{
	if( !Editor_GetModified( m_hWnd ) ){
		m_nChanged = 0;
		return;
	}
	const ULONGLONG nNow = GetTickCount64();
	if( m_nChanged == 0 )  m_nChanged = nNow;
	WCHAR sz[80];
	swprintf_s( sz, L"Not saved for %llu minutes", ( nNow - m_nChanged ) / 60000 );
	Editor_SetStatusW( m_hWnd, sz );
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( nEvent & EVENT_CREATE_FRAME ){
		m_nTimer = SetTimer( NULL, 0, INTERVAL, OnTimer );
		if( m_nTimer != 0 )  s_timers[m_nTimer] = this;
	}
	if( nEvent & EVENT_DOC_SEL_CHANGED )  m_nChanged = 0;   // 別の文書
	if( ( nEvent & EVENT_CLOSE_FRAME ) && m_nTimer != 0 ){
		KillTimer( NULL, m_nTimer );
		s_timers.erase( m_nTimer );
		m_nTimer = 0;
	}
}
```

## 注意事項

- 例のように、`SetTimer` のウィンドウには `NULL` を指定してください。EmEditor も、自分のウィンドウでタイマーを使用しています。プラグインが同じウィンドウと同じ番号を使用すると、EmEditor のタイマーが置き換えられてしまいます。
- `EVENT_CLOSE_FRAME` が発生したら、タイマーを停止してください。停止する前に DLL がアンロードされると、EmEditor が異常終了します。
- タイマーは、EmEditor のウィンドウごとに 1 つずつあります。タイマーに対応するウィンドウのオブジェクトは、マップ `s_timers` で探します。
- マクロの実行中や、EmEditor が時間のかかるコマンドを処理している間、タイマーの関数は実行されません。
- タイマーの関数が実行される時には、タイマーを開始した時とは別の文書がアクティブになっている場合があります。例の `CountWords` は、その時点でアクティブな文書を使用します。
- 繰り返し実行されるタイマーの関数では、メッセージ ボックスを表示しないでください。メッセージ ボックスが開いている間も、タイマーは動き続けます。
- 例外を処理していない場合など、タイマーの関数でエラーが発生しても、何も表示されません。関数の残りの部分は実行されません。タイマーが何もしていないように見える場合は、[デバッガー](build_debug)で EmEditor を起動してください。

## 関連項目

- [イベントに応答する (チュートリアル)](events)
- [イベントの順序を確認する (チュートリアル)](event_order)
- [時間のかかる処理をバックグラウンドで実行する (チュートリアル)](thread)
- [複数のウィンドウに対応する (チュートリアル)](windows)
