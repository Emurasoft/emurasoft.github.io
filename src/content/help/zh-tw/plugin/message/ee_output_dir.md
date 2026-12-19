# EE\_OUTPUT\_DIR

為輸出列設定目前目錄。您能明確地傳送該訊息或用 [Editor\_OutputDir](../macro/editor_outputdir) 內嵌函式。

```cpp
EE_OUTPUT_DIR
wParam = 0;
lParam = (LPARAM) (LPCWSTR) szCurrDir;
```

## 參數

`szCurrDir`

指定目前目錄。該資訊是必需的如果文字含有一個只能從目前目錄上跳躍的、可按一下的相對路徑。

## 返回值

不使用返回值。

## 支援版本

支援 EmEditor 7.00 或之後的版本。
