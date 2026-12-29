# 與其他人共用外掛程式 (教學)

外掛程式是單一的 DLL 檔案，因此很容易提供給其他人。 {{win}}

## 共用之前

1. 建置 x64 的發行版本。請參閱[建置和偵錯 (教學)](build_debug)。
2. 在沒有 Visual Studio 的電腦上，或在新的使用者帳戶中測試。
3. 使用大型檔案、多個索引標籤和多個視窗進行測試。
4. 如果外掛程式有視窗，請使用深色主題進行測試。
5. 增加版本號碼 (`_IDS_VER`)。

使用者需要使用 EmEditor Professional，因為 EmEditor Free 不會載入外掛程式。

## 安裝

使用者將 DLL 複製到資料夾，然後使用 [**自訂外掛程式**](../../cmd/tools/customize_plug_ins) 新增。如需步驟，請參閱[安裝外掛程式](../../howto/plugin/plugin_install)。EmEditor 不會複製該檔案，因此檔案必須留在該資料夾中。

如果要使用自己的安裝程式安裝外掛程式，請先關閉 EmEditor，因為 EmEditor 會讓 DLL 保持開啟。

## 簽章

如果您有程式碼簽署憑證，請簽署 DLL。Windows 和防毒程式會更信任已簽署的檔案。

## EmEditor 的版本

新的函式無法在舊版的 EmEditor 中運作。許多參考頁面都有「支援版本」一節，說明最早支援的版本。如果使用新的函式，請檢查版本：

以下範例會顯示 EmEditor 的版本，並檢查是否為 26.5 或之後的版本。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT nVersion = Editor_GetVersion( hwndView );   // 版本 26.5.3 為 265003
	WCHAR sz[80];
	swprintf_s( sz, L"%u: %s", nVersion, nVersion >= 265000 ? L"supported" : L"not supported" );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

[各版本的新函式](../versions)依版本列出了各個函式。

## 另請參閱

- [建置和偵錯 (教學)](build_debug)
- [多種語言的文字 (教學)](localized)
- [範例外掛程式](../samples)
- [從命令列建置 (教學)](command_line)
