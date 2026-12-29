# STRING\_BUF

用於 [EE\_INFO 訊息](../message/ee_info) 中。

```cpp
typedef struct _STRING_BUF {
	LPWSTR pBuf;
	UINT cchBuf;
} STRING_BUF;
```

## 成員

`pBuf`

指定用於檢索字串的緩衝區。

`cchBuf`

指定以字元為單位的緩衝區大小。

## 範例

傳送訊息之前，請設定 `pBuf` 和 `cchBuf`。緩衝區必須足以容納整個路徑。使用 EI\_GET\_FILE\_NAME\_EX 時，EmEditor 不會傳回所需的大小，因此請使用 32768 個字元的緩衝區。使用 EI\_GET\_TITLE 時，請先將 lParam 設為 0 並傳送訊息，以取得所需的大小。以下範例會在狀態列上顯示文件的路徑。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::vector<WCHAR> buf( 32768 );   // 也可以取得比 MAX_PATH 更長的路徑
	STRING_BUF sb = { buf.data(), (UINT)buf.size() };
	Editor_Info( hwndView, EI_GET_FILE_NAME_EX, (LPARAM)&sb );
	Editor_SetStatusW( hwndView, buf.data() );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor Professional Version 20.6 或之後的版本。
