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

## 支援版本

支援 EmEditor 7.00 或之後的版本。
