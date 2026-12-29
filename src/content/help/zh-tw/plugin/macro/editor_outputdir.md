# Editor\_OutputDir

為輸出列設定目前的目錄。您能直接用該內嵌函式或明確地傳送 [EE\_OUTPUT\_DIR](../message/ee_output_dir) 訊息。

```cpp
BOOL Editor_OutputDir( HWND hwnd, LPCWSTR pszCurrDir );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pszCurrDir`

指定目前的目錄。該資訊是必需的如果文字含有一個只能從目前的目錄上跳躍的、可按一下的相對路徑。

## 返回值

不使用返回值。

## 範例

以下範例會將編譯器的訊息寫入輸出列。檔案名稱不含路徑，因此需要設定目前的目錄，才能按兩下跳至檔案。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_OutputDir( hwndView, L"C:\\Projects\\Hello" );
	Editor_OutputString( hwndView, L"main.cpp(12): error C2065: 'x': undeclared identifier\r\n", FLAG_OPEN_OUTPUT );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor 7.00 或之後的版本。
