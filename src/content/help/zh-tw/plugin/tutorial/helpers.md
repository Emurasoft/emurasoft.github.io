# 實用的輔助函式 (教學)

EmEditor 的許多函式都需要使用結構，或需要使用緩衝區呼叫兩次。以下的標頭檔可以讓最常見的工作變得簡短。您可以將它複製到自己的專案。 {{win}}

## 標頭檔

請將此程式碼以 `EditorHelpers.h` 的名稱儲存在專案的資料夾中。在 `MyPlugin.cpp` 中，將 `#include "EditorHelpers.h"` 加入 `#include "MyPlugin.h"` 的下方。

```cpp
#pragma once
#include <string>
#include <vector>
#include <stdarg.h>

// 文件的全部文字
inline std::wstring GetText( HWND hwnd )
{
	const UINT_PTR n = Editor_GetTextW( hwnd, 0, NULL );
	std::vector<WCHAR> buf( n + 1 );
	Editor_GetTextW( hwnd, n + 1, buf.data() );
	return buf.data();
}

// 選取的文字，或空字串
inline std::wstring GetSelText( HWND hwnd )
{
	const UINT_PTR n = Editor_GetSelTextW( hwnd, 0, NULL );
	std::vector<WCHAR> buf( n + 1 );
	Editor_GetSelTextW( hwnd, n + 1, buf.data() );
	return buf.data();
}

// 一行文字，不含換行字元；第一行是 0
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

// 行數
inline UINT_PTR GetLineCount( HWND hwnd )
{
	return Editor_GetLines( hwnd, POS_LOGICAL_W );
}

// 插入文字，或取代選取的文字；不會覆寫後面的文字
inline void InsertText( HWND hwnd, const std::wstring& str )
{
	Editor_InsertW( hwnd, str.c_str(), true );
}

inline void SelectAll( HWND hwnd )
{
	Editor_ExecCommand( hwnd, EEID_EDIT_SELECT_ALL );
}

// 游標的位置；第一行和第一欄都是 0
inline POINT_PTR GetCursor( HWND hwnd )
{
	POINT_PTR pt = { 0 };
	Editor_GetCaretPos( hwnd, POS_LOGICAL_W, &pt );
	return pt;
}

// 移動游標，或將文字選取到新的位置
inline void MoveCursor( HWND hwnd, LONG_PTR x, LONG_PTR y, bool bSelect = false )
{
	POINT_PTR pt = { x, y };
	Editor_SetCaretPosEx( hwnd, POS_LOGICAL_W, &pt, bSelect );
}

// 檔案的完整路徑；新文件只有名稱，例如「未命名-1」
inline std::wstring GetFilePath( HWND hwnd )
{
	std::vector<WCHAR> buf( 32768 );   // Windows 路徑的最大長度
	STRING_BUF sb = { buf.data(), (UINT)buf.size() };
	Editor_Info( hwnd, EI_GET_FILE_NAME_EX, (LPARAM)&sb );
	return buf.data();
}

// 文件的名稱，不含資料夾
inline std::wstring GetFileName( HWND hwnd )
{
	const std::wstring str = GetFilePath( hwnd );
	return str.substr( str.find_last_of( L'\\' ) + 1 );
}

// 使用 printf 的格式在狀態列上顯示文字
inline void SetStatus( HWND hwnd, LPCWSTR pszFormat, ... )
{
	WCHAR sz[500];
	va_list args;
	va_start( args, pszFormat );
	_vsnwprintf_s( sz, _countof( sz ), _TRUNCATE, pszFormat, args );
	va_end( args );
	Editor_SetStatusW( hwnd, sz );
}

// 物件存在期間，將所有變更合併為一次復原，並停止繪製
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

## 範例

以下範例會將選取的文字轉換為大寫。如果沒有選取任何文字，則會轉換整個文件。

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

以下範例會在每個非空行的行首插入「- 」。`changes` 物件會存在到函式結束為止，因此只要執行一次 **復原**，就會移除所有變更。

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

- `hwnd` 可以是檢視或框架的視窗。如果是框架，函式會使用使用中的文件。
- 這些函式會複製文字。如果文件非常大，請不要呼叫 `GetText`，而要逐行讀取。請參閱[大型檔案 (教學)](large_files)。
- `GetText` 和 `GetSelText` 會依照文件中的原樣傳回換行字元。
- `GetText` 也會傳回 CSV 文件的標題行和被篩選隱藏的行，但 `SelectAll` 不會選取這些行。如果文件有這樣的行，請不要以這種方式取代全部文字。

## 另請參閱

- [讀取和變更文字 (教學)](text)
- [處理行 (教學)](lines)
- [從巨集到外掛程式 (教學)](from_macro)
- [實用的簡短外掛程式 (教學)](recipes)
