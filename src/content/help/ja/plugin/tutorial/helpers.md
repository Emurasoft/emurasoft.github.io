# 便利な補助関数を使用する (チュートリアル)

EmEditor の関数には、構造体が必要なものや、バッファーを使って 2 回呼び出す必要があるものが多くあります。次のヘッダー ファイルを使用すると、よく行う処理を短く書くことができます。自由にプロジェクトにコピーしてください。 {{win}}

## ヘッダー ファイル

次のコードを、プロジェクトのフォルダーに `EditorHelpers.h` という名前で保存します。`MyPlugin.cpp` で、`#include "EditorHelpers.h"` を `#include "MyPlugin.h"` の下に追加します。

```cpp
#pragma once
#include <string>
#include <vector>
#include <stdarg.h>

// 文書全体の文字列
inline std::wstring GetText( HWND hwnd )
{
	const UINT_PTR n = Editor_GetTextW( hwnd, 0, NULL );
	std::vector<WCHAR> buf( n + 1 );
	Editor_GetTextW( hwnd, n + 1, buf.data() );
	return buf.data();
}

// 選択した文字列。選択していない場合は空の文字列
inline std::wstring GetSelText( HWND hwnd )
{
	const UINT_PTR n = Editor_GetSelTextW( hwnd, 0, NULL );
	std::vector<WCHAR> buf( n + 1 );
	Editor_GetSelTextW( hwnd, n + 1, buf.data() );
	return buf.data();
}

// 改行を除いた 1 行の文字列。最初の行は 0
inline std::wstring GetLine( HWND hwnd, UINT_PTR y )
{
	GET_LINE_INFO gli = { 0 };
	gli.flags = FLAG_LOGICAL;
	gli.yLine = y;
	gli.cch = Editor_GetLineW( hwnd, &gli, NULL );
	std::vector<WCHAR> buf( gli.cch + 1 );
	Editor_GetLineW( hwnd, &gli, buf.data() );
	return buf.data();
}

// 行数
inline UINT_PTR GetLineCount( HWND hwnd )
{
	return Editor_GetLines( hwnd, POS_LOGICAL_W );
}

// 文字列を挿入するか、選択テキストを置換する。後ろの文字列は上書きしない
inline void InsertText( HWND hwnd, const std::wstring& str )
{
	Editor_InsertW( hwnd, str.c_str(), true );
}

inline void SelectAll( HWND hwnd )
{
	Editor_ExecCommand( hwnd, EEID_EDIT_SELECT_ALL );
}

// カーソルの位置。最初の行と最初の桁は 0
inline POINT_PTR GetCursor( HWND hwnd )
{
	POINT_PTR pt = { 0 };
	Editor_GetCaretPos( hwnd, POS_LOGICAL_W, &pt );
	return pt;
}

// カーソルを移動する、または新しい位置までの文字列を選択する
inline void MoveCursor( HWND hwnd, LONG_PTR x, LONG_PTR y, bool bSelect = false )
{
	POINT_PTR pt = { x, y };
	Editor_SetCaretPosEx( hwnd, POS_LOGICAL_W, &pt, bSelect );
}

// ファイルの完全なパス。新規文書の場合は、Untitled-1 などの名前のみ
inline std::wstring GetFilePath( HWND hwnd )
{
	std::vector<WCHAR> buf( 32768 );   // Windows のパスの最大の長さ
	STRING_BUF sb = { buf.data(), (UINT)buf.size() };
	Editor_Info( hwnd, EI_GET_FILE_NAME_EX, (LPARAM)&sb );
	return buf.data();
}

// フォルダーを除いた文書の名前
inline std::wstring GetFileName( HWND hwnd )
{
	const std::wstring str = GetFilePath( hwnd );
	return str.substr( str.find_last_of( L'\\' ) + 1 );
}

// printf と同じ書式で、ステータス バーに文字列を表示する
inline void SetStatus( HWND hwnd, LPCWSTR pszFormat, ... )
{
	WCHAR sz[500];
	va_list args;
	va_start( args, pszFormat );
	_vsnwprintf_s( sz, _countof( sz ), _TRUNCATE, pszFormat, args );
	va_end( args );
	Editor_SetStatusW( hwnd, sz );
}

// オブジェクトが存在する間、すべての変更を 1 回で元に戻せるようにまとめ、描画を停止する
class CManyChanges
{
	HWND m_hwnd;
public:
	explicit CManyChanges( HWND hwnd ) : m_hwnd( hwnd )
	{
		Editor_Redraw( m_hwnd, FALSE );
		Editor_Info( m_hwnd, EI_COMBINE_HISTORY, TRUE );
	}
	~CManyChanges()
	{
		Editor_Info( m_hwnd, EI_COMBINE_HISTORY, FALSE );
		Editor_Redraw( m_hwnd, TRUE );
	}
};
```

## 例

次の例では、選択した文字列を大文字に変換します。何も選択されていない場合は、文書全体を大文字に変換します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str = GetSelText( hwndView );
	if( str.empty() ){
		str = GetText( hwndView );
		SelectAll( hwndView );
	}
	if( !str.empty() )  CharUpperBuffW( str.data(), (DWORD)str.length() );
	InsertText( hwndView, str );

	const POINT_PTR pt = GetCursor( hwndView );
	SetStatus( hwndView, L"%s, line %Id", GetFileName( hwndView ).c_str(), pt.y + 1 );
}
```

次の例では、空の行を除く各行の先頭に「- 」を挿入します。オブジェクト `changes` が関数の終わりまで存在するため、「元に戻す」を 1 回実行すると、すべての変更が元に戻ります。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	CManyChanges changes( hwndView );
	for( UINT_PTR y = GetLineCount( hwndView ); y-- > 0; ){
		if( GetLine( hwndView, y ).empty() )  continue;
		MoveCursor( hwndView, 0, y );
		InsertText( hwndView, L"- " );
	}
}
```

## 注意

- `hwnd` には、ビューとフレームのどちらのウィンドウも指定できます。フレームを指定すると、アクティブな文書が対象になります。
- これらの関数は、文字列をコピーします。文書が非常に大きい場合は、`GetText` を呼び出さずに、1 行ずつ読み取ってください。[大きなファイルを処理する (チュートリアル)](large_files)を参照してください。
- `GetText` と `GetSelText` は、改行コードを文書にあるとおりに返します。
- `GetText` は、CSV 文書のヘディング行やフィルターで非表示になっている行も返しますが、`SelectAll` はそれらの行を選択しません。文書にそのような行がある場合は、この方法で文書全体を置き換えないでください。

## 関連項目

- [文字列を取得、変更する (チュートリアル)](text)
- [各行を処理する (チュートリアル)](lines)
- [マクロをプラグインに書き換える (チュートリアル)](from_macro)
- [短くて便利なプラグインの例 (チュートリアル)](recipes)
